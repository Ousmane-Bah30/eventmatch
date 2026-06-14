import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import EventCard from '../components/EventCard';
import Panel from '../components/Panel';
import { useEventmatch } from '../context/useEventmatch';
import { getEventCardData, getPublishedEvents } from '../utils/eventDisplay';

function UserSearch() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { categories, events, favorites, toggleFavorite } = useEventmatch();
  const [liked, setLiked] = useState(() => new Set());
  const query = searchParams.get('q')?.toLowerCase() ?? '';
  const publishedEvents = getPublishedEvents(events);
  const results = query
    ? publishedEvents.filter((event) => {
        const category = categories.find((item) => item.id === event.categoryId);
        return `${event.title} ${event.place} ${category?.label ?? ''}`.toLowerCase().includes(query);
      })
    : publishedEvents;

  const toggleLike = (id) => {
    toggleFavorite(id);
    setLiked((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }

      return next;
    });
  };

  return (
    <div className="content-page">
      <div className="page-head user-page-head">
        <div>
          <h1>Recherche</h1>
          <p>{query ? `Résultats pour "${query}"` : 'Tous les événements disponibles'}</p>
        </div>
      </div>

      {results.length > 0 ? (
        <div className="event-grid user-content-grid">
          {results.map((event, index) => (
            <EventCard
              event={getEventCardData(event, categories)}
              index={index}
              key={event.id}
              liked={liked.has(event.id) || favorites.includes(event.id)}
              onLike={(id) => {
                toggleLike(id);
                navigate('/utilisateur/favoris');
              }}
              onOpen={() => navigate(`/utilisateur/evenements/${event.id}`)}
            />
          ))}
        </div>
      ) : (
        <Panel title="Aucun résultat">
          <EmptyState
            title="Aucun événement trouvé"
            message="Aucun événement réel ne correspond à cette recherche pour le moment."
            action={
              <Link className="ghost-button inline-link" to="/utilisateur">
                Retour à l'accueil
              </Link>
            }
          />
        </Panel>
      )}
    </div>
  );
}

export default UserSearch;
