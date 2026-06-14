import { useState } from 'react';
import DataTable from '../components/DataTable';
import EmptyState from '../components/EmptyState';
import Panel from '../components/Panel';
import { useEventmatch } from '../context/useEventmatch';

const roleLabels = {
  user: 'utilisateur',
  organizer: 'organisateur',
  admin: 'administrateur',
};

const emptyForm = { name: '', email: '', password: 'eventmatch123', organization: '' };

function AdminAccountsPage({ role }) {
  const { accounts, addAccount } = useEventmatch();
  const [form, setForm] = useState(emptyForm);
  const roleAccounts = accounts.filter((account) => account.role === role);
  const label = roleLabels[role];

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) return;
    addAccount({ ...form, role });
    setForm(emptyForm);
  };

  return (
    <div className="content-page">
      <div className="page-head">
        <div>
          <h1>Créer un {label}</h1>
          <p>
            Le compte créé ici pourra se connecter avec l&apos;email et le mot de passe saisi.
          </p>
        </div>
      </div>

      <div className="dashboard-grid">
        <Panel title={`Nouveau ${label}`}>
          <form className="admin-form" onSubmit={handleSubmit}>
            <label>
              Nom complet
              <input
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="Prénom Nom"
                required
              />
            </label>
            <label>
              Email
              <input
                type="email"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="compte@exemple.com"
                required
              />
            </label>
            <label>
              Mot de passe
              <input
                type="text"
                value={form.password}
                onChange={(e) => updateField('password', e.target.value)}
                placeholder="Minimum 6 caractères"
                required
                minLength={6}
              />
            </label>
            {role === 'organizer' && (
              <label>
                Organisation
                <input
                  value={form.organization}
                  onChange={(e) => updateField('organization', e.target.value)}
                  placeholder="Nom de l'organisation"
                />
              </label>
            )}
            <button className="primary-button purple" type="submit">
              Créer le compte
            </button>
          </form>
        </Panel>

        <Panel title={`${label}s créés (${roleAccounts.length})`}>
          {roleAccounts.length > 0 ? (
            <DataTable
              columns={['Nom', 'Email', 'Statut']}
              rows={roleAccounts.map((account) => [
                account.name,
                account.email,
                account.status,
              ])}
            />
          ) : (
            <EmptyState
              title={`Aucun ${label}`}
              message="La liste sera remplie dès que vous créerez un compte."
            />
          )}
        </Panel>
      </div>
    </div>
  );
}

export default AdminAccountsPage;
