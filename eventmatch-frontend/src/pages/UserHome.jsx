import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import EventCard from '../components/EventCard';
import Icon from '../components/Icon';
import { useEventmatch } from '../context/useEventmatch';
import { getEventCardData, getPublishedEvents } from '../utils/eventDisplay';

function UserHome() {
  const navigate = useNavigate();
  const { categories, events, favorites, toggleFavorite } = useEventmatch();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const publishedEvents = getPublishedEvents(events);

  const toggleLike = (id) => {
    toggleFavorite(id);
    navigate('/utilisateur/favoris');
  };

  const handleSearch = (event) => {
    event.preventDefault();
    const query = searchTerm.trim();

    if (query) {
      navigate(`/utilisateur/recherche?q=${encodeURIComponent(query)}`);
    } else {
      navigate('/utilisateur/recherche');
    }
  };

  return (
    <>
      <header className="hero-user">
        <h1>
          <Icon name="sparkles" size={24} />
          Découvrez les événements en Guinée
        </h1>
        <p>Les événements publiés depuis l'administration apparaîtront ici.</p>
        <form className="search-box" onSubmit={handleSearch}>
          <Icon name="search" size={18} />
          <input
            aria-label="Rechercher un événement"
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Rechercher un événement, une ville..."
            value={searchTerm}
          />
          <button type="submit">Chercher</button>
        </form>
      </header>

      <div className="categories" aria-label="Catégories d'événements">
        {[{ id: 'all', label: 'Tous', icon: 'sparkles' }, ...categories].map((category) => (
          <button
            className={`category-chip ${activeCategory === category.id ? 'active' : ''}`}
            key={category.id}
            onClick={() => {
              setActiveCategory(category.id);
              navigate(category.id === 'all' ? '/utilisateur' : `/utilisateur/categories/${category.id}`);
            }}
            type="button"
          >
            <Icon name={category.icon} size={14} />
            {category.label}
          </button>
        ))}
      </div>

      {publishedEvents.length > 0 ? (
        <div className="event-grid">
          {publishedEvents.map((event, index) => (
            <EventCard
              event={getEventCardData(event, categories)}
              index={index}
              key={event.id}
              liked={favorites.includes(event.id)}
              onLike={toggleLike}
              onOpen={() => navigate(`/utilisateur/evenements/${event.id}`)}
            />
          ))}
        </div>
      ) : (
        <div className="content-page">
          <EmptyState
            title="Aucun événement disponible"
            message="Les événements apparaîtront ici après leur création et publication par l'administration."
          />
        </div>
      )}

      <section className="recommendations">
        <div className="section-heading">
          <h2>
            <Icon name="cpu" size={19} />
            À découvrir
          </h2>
          <p>Liste construite uniquement avec les événements réels publiés.</p>
        </div>
        {publishedEvents.length > 0 ? (
          <div className="recommendation-row">
            {publishedEvents.slice(0, 4).map((event, index) => {
              const eventView = getEventCardData(event, categories);

              return (
                <button
                  className="recommendation-card"
                  key={event.id}
                  onClick={() => navigate(`/utilisateur/evenements/${event.id}`)}
                  style={{ animationDelay: `${index * 0.1}s` }}
                  type="button"
                >
                  <div className="recommendation-top">
                    <strong>{eventView.label}</strong>
                    <Icon name={eventView.icon} size={14} />
                  </div>
                  <h3>{eventView.title}</h3>
                  <p>
                    <Icon name="calendar" size={12} />
                    {eventView.date || 'Date à définir'} · {eventView.place || 'Lieu à définir'}
                  </p>
                </button>
              );
            })}
          </div>
        ) : (
          <EmptyState
            title="Pas encore de recommandations"
            message="Les recommandations utiliseront les événements réels créés dans l'application."
            action={
              <Link className="ghost-button inline-link" to="/utilisateur">
                Voir l'accueil
              </Link>
            }
          />
        )}
      </section>
    </>
  );
}

export default UserHome;
