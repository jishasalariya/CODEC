import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ClubEvent, PageRoute } from './data/clubData';
import { useClubStore } from './store/useClubStore';
import { LogoIntro } from './components/LogoIntro';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { EventModal } from './components/EventModal';
import { HomePage } from './pages/HomePage';
import { EventsPage } from './pages/EventsPage';
import { MembersPage } from './pages/MembersPage';
import { AdminPage } from './pages/AdminPage';

function parseInitialLocation(): { route: PageRoute; section: string } {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  const hash = window.location.hash.replace('#', '').toLowerCase();

  if (path === '/admin' || hash === 'admin') return { route: 'admin', section: '' };
  if (path === '/events' || hash === 'events') return { route: 'events', section: '' };
  if (path === '/members' || hash === 'members') return { route: 'members', section: '' };
  if (hash === 'about') return { route: 'home', section: 'about' };
  return { route: 'home', section: '' };
}

export function App() {
  const initial = parseInitialLocation();
  const [route, setRoute] = useState<PageRoute>(initial.route);
  const [activeSection, setActiveSection] = useState<string>(initial.section);
  const [selectedEvent, setSelectedEvent] = useState<ClubEvent | null>(null);
  const [showIntro, setShowIntro] = useState<boolean>(initial.route !== 'admin');

  const {
    events,
    registrations,
    isAdminAuthenticated,
    adminEmail,
    isSupabaseConfigured,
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
  } = useClubStore();

  const navigate = (nextRoute: PageRoute, sectionId?: string) => {
    setRoute(nextRoute);
    setActiveSection(sectionId ?? '');

    const targetUrl =
      nextRoute === 'home'
        ? sectionId
          ? `/#${sectionId}`
          : '/'
        : `/${nextRoute}`;

    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 90);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const syncLocation = () => {
      const parsed = parseInitialLocation();
      setRoute(parsed.route);
      setActiveSection(parsed.section);
      if (parsed.route === 'admin') {
        setShowIntro(false);
      }
    };
    window.addEventListener('hashchange', syncLocation);
    window.addEventListener('popstate', syncLocation);
    return () => {
      window.removeEventListener('hashchange', syncLocation);
      window.removeEventListener('popstate', syncLocation);
    };
  }, []);

  useEffect(() => {
    if (route !== 'home') {
      setActiveSection('');
      return;
    }

    const aboutEl = document.getElementById('about');
    if (!aboutEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection('about');
          } else {
            setActiveSection((prev) => (prev === 'about' ? '' : prev));
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(aboutEl);
    return () => observer.disconnect();
  }, [route]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F2] text-[#141318]">
      <AnimatePresence>
        {showIntro && <LogoIntro onComplete={() => setShowIntro(false)} />}
      </AnimatePresence>

      <Navbar activeRoute={route} activeSection={activeSection} onNavigate={navigate} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {route === 'home' && (
            <motion.div
              key="page-home"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <HomePage onNavigate={navigate} />
            </motion.div>
          )}

          {route === 'events' && (
            <motion.div
              key="page-events"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <EventsPage events={events} onSelectEvent={setSelectedEvent} />
            </motion.div>
          )}

          {route === 'members' && (
            <motion.div
              key="page-members"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <MembersPage />
            </motion.div>
          )}

          {route === 'admin' && (
            <motion.div
              key="page-admin"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <AdminPage
                events={events}
                registrations={registrations}
                isAuthenticated={isAdminAuthenticated}
                adminEmail={adminEmail}
                isSupabaseConfigured={isSupabaseConfigured}
                dbError={dbError}
                onLogin={loginAdmin}
                onLogout={logoutAdmin}
                onAddEvent={addEvent}
                onToggleRegistration={toggleEventRegistration}
                onToggleStatus={toggleEventStatus}
                onDeleteEvent={deleteEvent}
                onResetDefaults={resetDefaultEvents}
                onDeleteRegistration={deleteRegistration}
                onNavigate={navigate}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer
        onNavigate={navigate}
        onReplayIntro={() => {
          window.scrollTo({ top: 0, behavior: 'auto' });
          setShowIntro(true);
        }}
      />

      <EventModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onRegister={addRegistration}
      />
    </div>
  );
}

export default App;
