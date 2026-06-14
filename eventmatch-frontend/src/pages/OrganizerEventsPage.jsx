import { Link } from 'react-router-dom';
import { useState } from 'react';
import Badge from '../components/Badge';
import DataTable from '../components/DataTable';
import EmptyState from '../components/EmptyState';
import Panel from '../components/Panel';
import { useEventmatch } from '../context/useEventmatch';
import { getEventCardData } from '../utils/eventDisplay';

function OrganizerEventsPage() {
  const { categories, events, addEvent, currentUser } = useEventmatch();
  const organizerEvents = events.filter((event) => event.createdBy === currentUser?.id);
  const [form, setForm] = useState({
    title: '',
    categoryId: '',
    date: '',
    place: '',
    price: '',
    capacity: '',
  });
  const [notification, setNotification] = useState(null);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.title.trim() || !form.categoryId) {
      return;
    }

    addEvent({
      ...form,
      organizer: currentUser?.name ?? '',
      createdBy: currentUser?.id,
      status: 'pending',
    });
    setForm({ title: '', categoryId: '', date: '', place: '', price: '', capacity: '' });
    
    // Afficher la notification
    setNotification('Votre événement a été soumis avec succès et est en attente de validation par un administrateur.');
    setTimeout(() => setNotification(null), 5000);
  };

  return (
    <div className="content-page">
      <div className="page-head">
        <div>
          <h1>Mes événements</h1>
          <p>Les événements créés ici restent en attente jusqu'à validation admin.</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <Panel title="Créer un événement">
          {notification && (
            <div style={{ backgroundColor: '#ecfdf5', color: '#065f46', padding: '10px 15px', borderRadius: '6px', marginBottom: '15px', fontSize: '14px' }}>
              {notification}
            </div>
          )}
          {categories.length > 0 ? (
            <form className="admin-form" onSubmit={handleSubmit}>
              <label>
                Titre
                <input value={form.title} onChange={(event) => updateField('title', event.target.value)} required />
              </label>
              <label>
                Catégorie
                <select value={form.categoryId} onChange={(event) => updateField('categoryId', event.target.value)} required>
                  <option value="">Choisir</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Date
                <input type="date" value={form.date} onChange={(event) => updateField('date', event.target.value)} />
              </label>
              <label>
                Lieu
                <input value={form.place} onChange={(event) => updateField('place', event.target.value)} />
              </label>
              <label>
                Prix
                <input value={form.price} onChange={(event) => updateField('price', event.target.value)} placeholder="Gratuit" />
              </label>
              <label>
                Places
                <input type="number" min="0" value={form.capacity} onChange={(event) => updateField('capacity', event.target.value)} />
              </label>
              <button className="primary-button green" type="submit">
                Soumettre
              </button>
            </form>
          ) : (
            <EmptyState
              title="Aucune catégorie"
              message="Les catégories sont créées dans l'espace admin avant de pouvoir publier un événement."
            />
          )}
        </Panel>

        <Panel title="Événements soumis">
          {organizerEvents.length > 0 ? (
            <DataTable
              columns={['Titre', 'Catégorie', 'Statut']}
              rows={organizerEvents.map((event) => {
                const eventView = getEventCardData(event, categories);
                return [event.title, eventView.label, <Badge tone={eventView.tone}>{event.status}</Badge>];
              })}
            />
          ) : (
            <EmptyState
              title="Aucun événement"
              message="Aucun événement organisateur n'a encore été créé."
              action={
                <Link className="ghost-button inline-link" to="/organisateur">
                  Retour au tableau de bord
                </Link>
              }
            />
          )}
        </Panel>
      </div>
    </div>
  );
}

export default OrganizerEventsPage;
