import { Link } from 'react-router-dom';
import { useState } from 'react';
import Badge from '../components/Badge';
import DataTable from '../components/DataTable';
import EmptyState from '../components/EmptyState';
import Icon from '../components/Icon';
import Panel from '../components/Panel';
import { useEventmatch } from '../context/useEventmatch';
import { getEventCardData } from '../utils/eventDisplay';

function AdminEventsPage() {
  const { accounts, categories, events, addEvent } = useEventmatch();
  const organizers = accounts.filter((account) => account.role === 'organizer');
  const [form, setForm] = useState({
    title: '',
    categoryId: '',
    date: '',
    place: '',
    price: '',
    capacity: '',
    organizer: '',
    status: 'published',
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

    addEvent({ ...form, createdBy: 'admin' });
    setForm({
      title: '',
      categoryId: '',
      date: '',
      place: '',
      price: '',
      capacity: '',
      organizer: '',
      status: 'published',
    });
    
    setNotification('Événement créé avec succès.');
    setTimeout(() => setNotification(null), 5000);
  };

  return (
    <div className="content-page">
      <div className="page-head">
        <div>
          <h1>Événements</h1>
          <p>Créez les événements réels qui seront visibles dans l'application.</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <Panel title="Nouvel événement">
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
                Organisateur
                <select value={form.organizer} onChange={(event) => updateField('organizer', event.target.value)}>
                  <option value="">Aucun</option>
                  {organizers.map((organizer) => (
                    <option key={organizer.id} value={organizer.name}>
                      {organizer.name}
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
              <label>
                Publication
                <select value={form.status} onChange={(event) => updateField('status', event.target.value)}>
                  <option value="published">Publier directement</option>
                  <option value="pending">Mettre en attente</option>
                </select>
              </label>
              <button className="primary-button purple" type="submit">
                Créer l'événement
              </button>
            </form>
          ) : (
            <EmptyState
              title="Créer une catégorie d'abord"
              message="Un événement doit être rattaché à une catégorie que vous avez créée."
              action={
                <Link className="primary-button purple" to="/admin/categories">
                  <Icon name="tag" size={15} />
                  Créer une catégorie
                </Link>
              }
            />
          )}
        </Panel>

        <Panel title="Événements créés">
          {events.length > 0 ? (
            <DataTable
              columns={['Titre', 'Catégorie', 'Statut', 'Actions']}
              rows={events.map((event) => {
                const eventView = getEventCardData(event, categories);
                return [
                  event.title,
                  eventView.label,
                  <Badge tone={eventView.tone}>{event.status}</Badge>,
                  event.status === 'pending' ? (
                    <Link className="small-button green" to={`/admin/evenements/${event.id}/validation?decision=examiner`}>
                      Examiner
                    </Link>
                  ) : (
                    <span className="empty-text">Publié</span>
                  ),
                ];
              })}
            />
          ) : (
            <EmptyState title="Aucun événement" message="Aucun événement réel n'existe encore." />
          )}
        </Panel>
      </div>
    </div>
  );
}

export default AdminEventsPage;
