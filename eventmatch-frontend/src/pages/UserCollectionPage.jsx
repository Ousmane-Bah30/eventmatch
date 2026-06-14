import { Link, useNavigate } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import EventCard from '../components/EventCard';
import Panel from '../components/Panel';
import { useEventmatch } from '../context/useEventmatch';
import { getEventCardData, getPublishedEvents } from '../utils/eventDisplay';

const pageCopy = {
  reservations: {
    title: 'Mes réservations',
    subtitle: 'Les réservations faites depuis votre espace utilisateur.',
    emptyTitle: 'Aucune réservation',
    emptyMessage: "Réservez un événement publié pour le retrouver ici.",
  },
  favorites: {
    title: 'Favoris',
    subtitle: 'Les événements que vous avez ajoutés à votre sélection.',
    emptyTitle: 'Aucun favori',
    emptyMessage: 'Ajoutez un événement aux favoris pour le retrouver ici.',
  },
  recommendations: {
    title: 'Recommandations',
    subtitle: 'Les recommandations utiliseront les événements réels publiés.',
    emptyTitle: 'Aucune recommandation',
    emptyMessage: "Les recommandations apparaîtront lorsqu'il y aura des événements publiés.",
  },
};

function UserCollectionPage({ type }) {
  const navigate = useNavigate();
  const { categories, events, favorites, reservations, toggleFavorite, currentUser } = useEventmatch();
  const copy = pageCopy[type];
  const publishedEvents = getPublishedEvents(events);
  const userReservations = reservations.filter((r) => r.userId === currentUser?.id);
  const eventIds = {
    reservations: userReservations.map((reservation) => reservation.eventId),
    favorites,
    recommendations: publishedEvents.slice(0, 4).map((event) => event.id),
  }[type];
  const visibleEvents = publishedEvents.filter((event) => eventIds.includes(event.id));

  return (
    <div className="content-page">
      <div className="page-head user-page-head">
        <div>
          <h1>{copy.title}</h1>
          <p>{copy.subtitle}</p>
        </div>
      </div>

      {visibleEvents.length > 0 ? (
        <div className="event-grid user-content-grid">
          {visibleEvents.map((event, index) => (
            <EventCard
              event={getEventCardData(event, categories)}
              index={index}
              key={event.id}
              liked={favorites.includes(event.id)}
              onLike={(id) => {
                toggleFavorite(id);
                navigate('/utilisateur/favoris');
              }}
              onOpen={() => navigate(`/utilisateur/evenements/${event.id}`)}
            />
          ))}
        </div>
      ) : (
        <Panel title={copy.title}>
          <EmptyState
            title={copy.emptyTitle}
            message={copy.emptyMessage}
            action={
              <Link className="ghost-button inline-link" to="/utilisateur">
                Voir les événements
              </Link>
            }
          />
        </Panel>
      )}
    </div>
  );
}

export default UserCollectionPage;
