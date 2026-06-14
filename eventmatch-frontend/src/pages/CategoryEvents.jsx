import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import EventCard from '../components/EventCard';
import Panel from '../components/Panel';
import { useEventmatch } from '../context/useEventmatch';
import { getEventCardData, getPublishedEvents } from '../utils/eventDisplay';

function CategoryEvents() {
  const navigate = useNavigate();
  const { categoryId } = useParams();
  const { categories, events, favorites, toggleFavorite } = useEventmatch();
  const [liked, setLiked] = useState(() => new Set());
  const category = categories.find((item) => item.id === categoryId);
  const categoryEvents = getPublishedEvents(events).filter((event) => event.categoryId === categoryId);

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
    navigate('/utilisateur/favoris');
  };

  if (!category) {
    return (
      <div className="content-page">
        <Panel title="Catégorie introuvable">
          <p className="empty-text">Cette catégorie n'existe pas dans la maquette.</p>
          <Link className="ghost-button inline-link" to="/utilisateur">
            Retour à l'accueil
          </Link>
        </Panel>
      </div>
    );
  }

  return (
    <div className="content-page">
      <div className="page-head user-page-head">
        <div>
          <h1>{category.label}</h1>
          <p>Événements disponibles dans cette catégorie.</p>
        </div>
      </div>

      {categoryEvents.length > 0 ? (
        <div className="event-grid user-content-grid">
          {categoryEvents.map((event, index) => (
            <EventCard
              event={getEventCardData(event, categories)}
              index={index}
              key={event.id}
              liked={liked.has(event.id) || favorites.includes(event.id)}
              onLike={toggleLike}
              onOpen={() => navigate(`/utilisateur/evenements/${event.id}`)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Aucun événement dans cette catégorie"
          message="Les événements apparaîtront ici après création et publication."
        />
      )}
    </div>
  );
}

export default CategoryEvents;
