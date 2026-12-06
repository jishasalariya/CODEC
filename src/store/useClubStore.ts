import { useEffect, useState } from 'react';
import {
  DEFAULT_EVENTS,
  type ClubEvent,
  type EventRegistration,
} from '../data/clubData';

const EVENTS_KEY = 'codec_suas_events_v1';
const REGISTRATIONS_KEY = 'codec_suas_registrations_v1';
const ADMIN_AUTH_KEY = 'codec_suas_admin_session_v1';

export const ADMIN_DEMO_CREDENTIALS = {
  email: 'admin@codec.suas.edu',
  password: 'CODEC@2026',
};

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
    loadFromStorage<ClubEvent[]>(EVENTS_KEY, DEFAULT_EVENTS)
  );

  const [registrations, setRegistrations] = useState<EventRegistration[]>(() =>
    loadFromStorage<EventRegistration[]>(REGISTRATIONS_KEY, [])
  );

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() =>
    loadFromStorage<boolean>(ADMIN_AUTH_KEY, false)
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
    } catch {
      // Ignore storage quota errors
    }
  }, [events]);

  useEffect(() => {
    try {
      window.localStorage.setItem(REGISTRATIONS_KEY, JSON.stringify(registrations));
    } catch {
      // Ignore storage quota errors
    }
  }, [registrations]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ADMIN_AUTH_KEY, JSON.stringify(isAdminAuthenticated));
    } catch {
      // Ignore storage quota errors
    }
  }, [isAdminAuthenticated]);

  const addEvent = (newEvent: Omit<ClubEvent, 'id' | 'isCustom'>) => {
    const created: ClubEvent = {
      ...newEvent,
      id: `custom-${Date.now()}`,
      isCustom: true,
    };
    setEvents((prev) => [created, ...prev]);
    return created;
  };

  const toggleEventRegistration = (eventId: string) => {
    setEvents((prev) =>
      prev.map((ev) =>
        ev.id === eventId ? { ...ev, registrationOpen: !ev.registrationOpen } : ev
      )
    );
  };

  const toggleEventStatus = (eventId: string) => {
    setEvents((prev) =>
      prev.map((ev) => {
        if (ev.id !== eventId) return ev;
        const nextStatus = ev.status === 'Upcoming' ? 'Organized' : 'Upcoming';
        return {
          ...ev,
          status: nextStatus,
          registrationOpen: nextStatus === 'Upcoming',
          tagLabel: nextStatus === 'Upcoming' ? 'UPCOMING EVENT' : 'ORGANIZED EVENT',
          tagVariant: nextStatus === 'Upcoming' ? 'orange' : 'navy',
        };
      })
    );
  };

  const deleteEvent = (eventId: string) => {
    setEvents((prev) => prev.filter((ev) => ev.id !== eventId));
  };

  const resetDefaultEvents = () => {
    setEvents(DEFAULT_EVENTS);
  };

  const addRegistration = (reg: Omit<EventRegistration, 'id' | 'submittedAt'>) => {
    const entry: EventRegistration = {
      ...reg,
      id: `reg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      submittedAt: new Date().toLocaleString(),
    };
    setRegistrations((prev) => [entry, ...prev]);
    return entry;
  };

  const deleteRegistration = (regId: string) => {
    setRegistrations((prev) => prev.filter((r) => r.id !== regId));
  };

  const loginAdmin = (email: string, password: string): boolean => {
    if (
      email.trim().toLowerCase() === ADMIN_DEMO_CREDENTIALS.email.toLowerCase() &&
      password === ADMIN_DEMO_CREDENTIALS.password
    ) {
      setIsAdminAuthenticated(true);
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
  };

  return {
    events,
    registrations,
    isAdminAuthenticated,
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
