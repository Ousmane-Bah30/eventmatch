import { useEffect, useMemo, useState } from 'react';
import axiosInstance from '../api/axios';
import EventmatchContext from './eventmatchContextObject';

const STORAGE_KEY = 'eventmatch_frontend_data_v2';
const LEGACY_STORAGE_KEYS = ['eventmatch_frontend_data_v1'];

const emptyData = {
  accounts: [],
  categories: [],
  events: [],
  reservations: [],
  favorites: [],
  currentUserId: null,
};

function makeId(prefix) {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}`;
}

function loadData() {
  try {
    LEGACY_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...emptyData, ...JSON.parse(saved) } : emptyData;
  } catch {
    return emptyData;
  }
}

function EventmatchProvider({ children }) {
  const [data, setData] = useState(loadData);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  // ── Auth ──────────────────────────────────────────────────────────────
  const currentUser = data.accounts.find((a) => a.id === data.currentUserId) ?? null;

  const register = async (payload) => {
    try {
      const response = await axiosInstance.post('/register', {
        name: payload.name.trim(),
        email: payload.email.trim().toLowerCase(),
        password: payload.password,
        password_confirmation: payload.password,
        role: payload.role ?? 'user',
        organization: payload.organization?.trim() ?? '',
      });
      
      const { user, token } = response.data;
      if (token) localStorage.setItem('auth_token', token);

      // Met à jour l'état local pour refléter le nouvel utilisateur
      setData((current) => ({
        ...current,
        accounts: [user, ...current.accounts],
        currentUserId: user.id,
      }));

      return { success: true, user };
    } catch (error) {
      return { 
        error: error.response?.data?.message || 'Erreur lors de la création du compte.' 
      };
    }
  };

  const login = async (email, password) => {
    try {
      const response = await axiosInstance.post('/login', { email, password });
      const { user, token } = response.data;
      
      if (token) localStorage.setItem('auth_token', token);

      // S'assurer que l'utilisateur est dans la liste des comptes en local pour la rétrocompatibilité temporaire
      setData((current) => {
        const exists = current.accounts.some((a) => a.id === user.id);
        return { 
          ...current, 
          accounts: exists ? current.accounts : [user, ...current.accounts],
          currentUserId: user.id 
        };
      });

      return { success: true, user };
    } catch (error) {
      return { 
        error: error.response?.data?.message || 'Email ou mot de passe incorrect.' 
      };
    }
  };

  const logout = async () => {
    try {
      await axiosInstance.post('/logout');
    } catch (error) {
      console.error('Logout error', error);
    } finally {
      localStorage.removeItem('auth_token');
      setData((current) => ({ ...current, currentUserId: null }));
    }
  };

  // ── Admin : créer un compte (sans mot de passe auto-défini) ───────────
  const addAccount = (payload) => {
    setData((current) => ({
      ...current,
      accounts: [
        {
          id: makeId('account'),
          name: payload.name.trim(),
          email: payload.email.trim().toLowerCase(),
          password: payload.password ?? 'eventmatch123',
          role: payload.role,
          organization: payload.organization?.trim() ?? '',
          status: 'active',
          createdAt: new Date().toISOString(),
        },
        ...current.accounts,
      ],
    }));
  };

  // ── Categories ────────────────────────────────────────────────────────
  const addCategory = (payload) => {
    setData((current) => ({
      ...current,
      categories: [
        {
          id: makeId('category'),
          label: payload.label.trim(),
          description: payload.description?.trim() ?? '',
          icon: payload.icon || 'tag',
          tone: payload.tone || 'blue',
          createdAt: new Date().toISOString(),
        },
        ...current.categories,
      ],
    }));
  };

  // ── Events ────────────────────────────────────────────────────────────
  const addEvent = (payload) => {
    setData((current) => ({
      ...current,
      events: [
        {
          id: makeId('event'),
          title: payload.title.trim(),
          categoryId: payload.categoryId,
          date: payload.date,
          place: payload.place?.trim() ?? '',
          price: payload.price?.trim() || 'Gratuit',
          capacity: Number(payload.capacity || 0),
          organizer: payload.organizer?.trim() ?? '',
          status: payload.status || 'pending',
          createdBy: payload.createdBy,
          createdAt: new Date().toISOString(),
        },
        ...current.events,
      ],
    }));
  };

  const updateEventStatus = (eventId, status) => {
    setData((current) => ({
      ...current,
      events: current.events.map((event) =>
        event.id === eventId ? { ...event, status } : event,
      ),
    }));
  };

  // ── Favorites & Reservations ──────────────────────────────────────────
  const toggleFavorite = (eventId) => {
    setData((current) => {
      const exists = current.favorites.includes(eventId);
      return {
        ...current,
        favorites: exists
          ? current.favorites.filter((id) => id !== eventId)
          : [eventId, ...current.favorites],
      };
    });
  };

  const addReservation = (eventId) => {
    setData((current) => {
      const exists = current.reservations.some((r) => r.eventId === eventId && r.userId === current.currentUserId);
      if (exists) return current;
      return {
        ...current,
        reservations: [
          {
            id: makeId('reservation'),
            eventId,
            userId: current.currentUserId,
            status: 'confirmed',
            createdAt: new Date().toISOString(),
          },
          ...current.reservations,
        ],
      };
    });
  };

  const value = useMemo(
    () => ({
      ...data,
      currentUser,
      register,
      login,
      logout,
      addAccount,
      addCategory,
      addEvent,
      addReservation,
      toggleFavorite,
      updateEventStatus,
    }),
    [data],
  );

  return <EventmatchContext.Provider value={value}>{children}</EventmatchContext.Provider>;
}

export default EventmatchProvider;
