import { useCallback, useEffect, useState } from 'react';
import {
  DEFAULT_EVENTS,
  type ClubEvent,
  type EventRegistration,
} from '../data/clubData';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

const EVENTS_KEY = 'codec_suas_events_v2';
const REGISTRATIONS_KEY = 'codec_suas_registrations_v1';
const ADMIN_AUTH_KEY = 'codec_suas_admin_session_v1';

export const ADMIN_DEMO_CREDENTIALS = {
  email: 'admin@codec.suas.edu',
  password: 'CODEC@2026',
};

interface DbEventRow {
  id: string;
  title: string;
  subtitle: string;
  category: ClubEvent['category'];
  status: ClubEvent['status'];
  registration_open: boolean;
  is_flagship: boolean;
  date: string;
  time: string;
  venue: string;
  tag_variant: ClubEvent['tagVariant'];
  tag_label: string;
  speakers: string[];
  tracks: string[];
  description: string;
  agenda: { time: string; item: string }[];
  prerequisites: string;
}

interface DbRegistrationRow {
  id: string;
  event_id: string;
  event_title: string;
  name: string;
  email: string;
  enrollment: string;
  year: string;
  track: string;
  created_at: string;
}

function mapDbEventToClubEvent(row: DbEventRow): ClubEvent {
  return {
    id: row.id,
    title: row.title,
    subtitle: row.subtitle,
    category: row.category,
    status: row.status,
    registrationOpen: row.registration_open,
    isFlagship: row.is_flagship,
    date: row.date,
    time: row.time,
    venue: row.venue,
    tagVariant: row.tag_variant,
    tagLabel: row.tag_label,
    speakers: Array.isArray(row.speakers) ? row.speakers : [],
    tracks: Array.isArray(row.tracks) ? row.tracks : [],
    description: row.description,
    agenda: Array.isArray(row.agenda) ? row.agenda : [],
    prerequisites: row.prerequisites,
  };
}

function mapClubEventToDbRow(ev: ClubEvent): DbEventRow {
  return {
    id: ev.id,
    title: ev.title,
    subtitle: ev.subtitle,
    category: ev.category,
    status: ev.status,
    registration_open: ev.registrationOpen,
    is_flagship: Boolean(ev.isFlagship),
    date: ev.date,
    time: ev.time,
    venue: ev.venue,
    tag_variant: ev.tagVariant,
    tag_label: ev.tagLabel,
    speakers: ev.speakers,
    tracks: ev.tracks,
    description: ev.description,
    agenda: ev.agenda,
    prerequisites: ev.prerequisites,
  };
}

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function useClubStore() {
  const [events, setEvents] = useState<ClubEvent[]>(() =>
    isSupabaseConfigured
      ? DEFAULT_EVENTS
      : loadFromStorage<ClubEvent[]>(EVENTS_KEY, DEFAULT_EVENTS)
  );

  const [registrations, setRegistrations] = useState<EventRegistration[]>(() =>
    isSupabaseConfigured ? [] : loadFromStorage<EventRegistration[]>(REGISTRATIONS_KEY, [])
  );

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() =>
    isSupabaseConfigured ? false : loadFromStorage<boolean>(ADMIN_AUTH_KEY, false)
  );

  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [dbError, setDbError] = useState<string | null>(null);
  const [loadingEvents, setLoadingEvents] = useState<boolean>(isSupabaseConfigured);

  const fetchEventsFromSupabase = useCallback(async () => {
    if (!supabase) return;
    setLoadingEvents(true);
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      setDbError(
        `Supabase events query failed (${error.message}). Make sure supabase/schema.sql has been executed.`
      );
      setLoadingEvents(false);
      return;
    }

    if (data && data.length > 0) {
      setEvents((data as DbEventRow[]).map(mapDbEventToClubEvent));
    }
    setDbError(null);
    setLoadingEvents(false);
  }, []);

  const fetchRegistrationsFromSupabase = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('registrations')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      setDbError(`Unable to load registrations: ${error.message}`);
      return;
    }

    if (data) {
      setRegistrations(
        (data as DbRegistrationRow[]).map((row) => ({
          id: row.id,
          eventId: row.event_id,
          eventTitle: row.event_title,
          name: row.name,
          email: row.email,
          enrollment: row.enrollment,
          year: row.year,
          track: row.track,
          submittedAt: new Date(row.created_at).toLocaleString(),
        }))
      );
    }
  }, []);

  // Sync Supabase Auth session & initial fetch
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    fetchEventsFromSupabase();

    supabase.auth.getSession().then(({ data: { session } }) => {
      const signedIn = Boolean(session?.user);
      setIsAdminAuthenticated(signedIn);
      setAdminEmail(session?.user?.email ?? null);
      if (signedIn) {
        fetchRegistrationsFromSupabase();
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const signedIn = Boolean(session?.user);
      setIsAdminAuthenticated(signedIn);
      setAdminEmail(session?.user?.email ?? null);
      if (signedIn) {
        fetchRegistrationsFromSupabase();
      } else {
        setRegistrations([]);
      }
    });

    return () => subscription.unsubscribe();
  }, [fetchEventsFromSupabase, fetchRegistrationsFromSupabase]);

  // Persist local fallback when Supabase is not configured
  useEffect(() => {
    if (isSupabaseConfigured) return;
    try {
      window.localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
    } catch {
      // ignore
    }
  }, [events]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    try {
      window.localStorage.setItem(REGISTRATIONS_KEY, JSON.stringify(registrations));
    } catch {
      // ignore
    }
  }, [registrations]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    try {
      window.localStorage.setItem(ADMIN_AUTH_KEY, JSON.stringify(isAdminAuthenticated));
    } catch {
      // ignore
    }
  }, [isAdminAuthenticated]);

  const addEvent = async (newEvent: Omit<ClubEvent, 'id' | 'isCustom'>) => {
    const slug = newEvent.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 32);
    const created: ClubEvent = {
      ...newEvent,
      id: `${slug || 'event'}-${Date.now()}`,
      isCustom: true,
    };

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('events').insert(mapClubEventToDbRow(created));
      if (error) {
        setDbError(`Could not publish event: ${error.message}`);
        throw new Error(error.message);
      }
      setDbError(null);
    }

    setEvents((prev) => [created, ...prev]);
    return created;
  };

  const toggleEventRegistration = async (eventId: string) => {
    const target = events.find((e) => e.id === eventId);
    if (!target) return;
    const nextOpen = !target.registrationOpen;

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from('events')
        .update({ registration_open: nextOpen })
        .eq('id', eventId);
      if (error) {
        setDbError(`Failed to update registration state: ${error.message}`);
        return;
      }
    }

    setEvents((prev) =>
      prev.map((ev) => (ev.id === eventId ? { ...ev, registrationOpen: nextOpen } : ev))
    );
  };

  const toggleEventStatus = async (eventId: string) => {
    const target = events.find((e) => e.id === eventId);
    if (!target) return;
    const nextStatus = target.status === 'Upcoming' ? 'Organized' : 'Upcoming';
    const nextRegOpen = nextStatus === 'Upcoming';
    const nextTagLabel = nextStatus === 'Upcoming' ? 'UPCOMING EVENT' : 'ORGANIZED EVENT';
    const nextTagVariant = nextStatus === 'Upcoming' ? 'apricot' : 'ink';

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from('events')
        .update({
          status: nextStatus,
          registration_open: nextRegOpen,
          tag_label: nextTagLabel,
          tag_variant: nextTagVariant,
        })
        .eq('id', eventId);
      if (error) {
        setDbError(`Failed to update event status: ${error.message}`);
        return;
      }
    }

    setEvents((prev) =>
      prev.map((ev) =>
        ev.id === eventId
          ? {
              ...ev,
              status: nextStatus,
              registrationOpen: nextRegOpen,
              tagLabel: nextTagLabel,
              tagVariant: nextTagVariant,
            }
          : ev
      )
    );
  };

  const deleteEvent = async (eventId: string) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('events').delete().eq('id', eventId);
      if (error) {
        setDbError(`Failed to delete event: ${error.message}`);
        return;
      }
    }

    setEvents((prev) => prev.filter((ev) => ev.id !== eventId));
  };

  const resetDefaultEvents = async () => {
    if (isSupabaseConfigured && supabase) {
      const rows = DEFAULT_EVENTS.map(mapClubEventToDbRow);
      const { error } = await supabase.from('events').upsert(rows, { onConflict: 'id' });
      if (error) {
        setDbError(`Failed to seed default events: ${error.message}`);
        return;
      }
      await fetchEventsFromSupabase();
      return;
    }

    setEvents(DEFAULT_EVENTS);
  };

  const addRegistration = async (reg: Omit<EventRegistration, 'id' | 'submittedAt'>) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('registrations').insert({
        event_id: reg.eventId,
        event_title: reg.eventTitle,
        name: reg.name,
        email: reg.email,
        enrollment: reg.enrollment,
        year: reg.year,
        track: reg.track,
      });
      if (error) {
        throw new Error(error.message);
      }
      if (isAdminAuthenticated) {
        await fetchRegistrationsFromSupabase();
      }
      return {
        ...reg,
        id: `sb-${Date.now()}`,
        submittedAt: new Date().toLocaleString(),
      };
    }

    const entry: EventRegistration = {
      ...reg,
      id: `reg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      submittedAt: new Date().toLocaleString(),
    };
    setRegistrations((prev) => [entry, ...prev]);
    return entry;
  };

  const deleteRegistration = async (regId: string) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('registrations').delete().eq('id', regId);
      if (error) {
        setDbError(`Failed to delete registration: ${error.message}`);
        return;
      }
    }

    setRegistrations((prev) => prev.filter((r) => r.id !== regId));
  };

  const loginAdmin = async (
    email: string,
    password: string
  ): Promise<{ ok: boolean; error?: string }> => {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        return { ok: false, error: error.message };
      }
      setIsAdminAuthenticated(Boolean(data.session));
      setAdminEmail(data.user?.email ?? null);
      await fetchRegistrationsFromSupabase();
      return { ok: true };
    }

    if (
      email.trim().toLowerCase() === ADMIN_DEMO_CREDENTIALS.email.toLowerCase() &&
      password === ADMIN_DEMO_CREDENTIALS.password
    ) {
      setIsAdminAuthenticated(true);
      setAdminEmail(ADMIN_DEMO_CREDENTIALS.email);
      return { ok: true };
    }
    return { ok: false, error: 'Invalid credentials for local preview mode.' };
  };

  const logoutAdmin = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setIsAdminAuthenticated(false);
    setAdminEmail(null);
  };

  return {
    events,
    registrations,
    isAdminAuthenticated,
    adminEmail,
    isSupabaseConfigured,
    loadingEvents,
    dbError,
    addEvent,
    toggleEventRegistration,
    toggleEventStatus,
    deleteEvent,
    resetDefaultEvents,
    addRegistration,
    deleteRegistration,
    loginAdmin,
    logoutAdmin,
  };
}
