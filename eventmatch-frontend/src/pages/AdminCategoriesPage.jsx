import { useState } from 'react';
import Badge from '../components/Badge';
import DataTable from '../components/DataTable';
import EmptyState from '../components/EmptyState';
import Panel from '../components/Panel';
import { iconOptions, toneOptions } from '../data/eventmatchData';
import { useEventmatch } from '../context/useEventmatch';

function AdminCategoriesPage() {
  const { categories, addCategory } = useEventmatch();
  const [form, setForm] = useState({ label: '', description: '', icon: 'tag', tone: 'blue' });

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.label.trim()) {
      return;
    }

    addCategory(form);
    setForm({ label: '', description: '', icon: 'tag', tone: 'blue' });
  };

  return (
    <div className="content-page">
      <div className="page-head">
        <div>
          <h1>Catégories</h1>
          <p>Créez vous-même les catégories qui apparaîtront côté utilisateur.</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <Panel title="Nouvelle catégorie">
          <form className="admin-form" onSubmit={handleSubmit}>
            <label>
              Nom
              <input value={form.label} onChange={(event) => updateField('label', event.target.value)} required />
            </label>
            <label>
              Description
              <input value={form.description} onChange={(event) => updateField('description', event.target.value)} />
            </label>
            <label>
              Icône
              <select value={form.icon} onChange={(event) => updateField('icon', event.target.value)}>
                {iconOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Couleur
              <select value={form.tone} onChange={(event) => updateField('tone', event.target.value)}>
                {toneOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <button className="primary-button purple" type="submit">
              Ajouter
            </button>
          </form>
        </Panel>

        <Panel title="Catégories créées">
          {categories.length > 0 ? (
            <DataTable
              columns={['Nom', 'Aperçu', 'Description']}
              rows={categories.map((category) => [
                category.label,
                <Badge tone={category.tone}>{category.label}</Badge>,
                category.description || 'Aucune description',
              ])}
            />
          ) : (
            <EmptyState title="Aucune catégorie" message="Aucune catégorie ne s'affiche tant que vous ne l'avez pas créée." />
          )}
        </Panel>
      </div>
    </div>
  );
}

export default AdminCategoriesPage;
