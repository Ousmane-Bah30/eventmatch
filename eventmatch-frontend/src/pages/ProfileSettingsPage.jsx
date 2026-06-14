import Icon from '../components/Icon';
import Panel from '../components/Panel';
import { useEventmatch } from '../context/useEventmatch';

function ProfileSettingsPage() {
  const { currentUser } = useEventmatch();

  if (!currentUser) return null;

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Mon Profil et Paramètres</h1>
          <p>Consultez et modifiez vos informations personnelles.</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <Panel title="Informations personnelles">
          <div style={{ maxWidth: '600px', display: 'grid', gap: '16px' }}>
            <div style={{ display: 'grid', gap: '6px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>
                Nom complet
              </label>
              <input
                type="text"
                defaultValue={currentUser.name}
                readOnly
                style={{ padding: '10px 14px', borderRadius: '6px', border: '1px solid #d1d5db', background: '#f3f4f6', color: '#4b5563', fontSize: '14px', outline: 'none' }}
              />
            </div>
            
            <div style={{ display: 'grid', gap: '6px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>
                Adresse email
              </label>
              <input
                type="email"
                defaultValue={currentUser.email}
                readOnly
                style={{ padding: '10px 14px', borderRadius: '6px', border: '1px solid #d1d5db', background: '#f3f4f6', color: '#4b5563', fontSize: '14px', outline: 'none' }}
              />
            </div>
            
            <div style={{ display: 'grid', gap: '6px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>
                Rôle
              </label>
              <input
                type="text"
                defaultValue={
                  currentUser.role === 'admin'
                    ? 'Administrateur'
                    : currentUser.role === 'organizer'
                    ? 'Organisateur'
                    : 'Utilisateur'
                }
                readOnly
                style={{ padding: '10px 14px', borderRadius: '6px', border: '1px solid #d1d5db', background: '#e5e7eb', color: '#6b7280', fontSize: '14px', outline: 'none' }}
              />
            </div>
            
            {currentUser.role === 'organizer' && currentUser.organization && (
              <div style={{ display: 'grid', gap: '6px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>
                  Organisation / Structure
                </label>
                <input
                  type="text"
                  defaultValue={currentUser.organization}
                  readOnly
                  style={{ padding: '10px 14px', borderRadius: '6px', border: '1px solid #d1d5db', background: '#f3f4f6', color: '#4b5563', fontSize: '14px', outline: 'none' }}
                />
              </div>
            )}

            <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #e5e7eb' }}>
              <button className="primary-button blue" type="button" disabled style={{ opacity: 0.6, cursor: 'not-allowed' }}>
                <Icon name="save" size={15} />
                Enregistrer les modifications
              </button>
              <p style={{ fontSize: '12px', color: '#6b7280', marginTop: '8px', lineHeight: '1.4' }}>
                * La modification de ces informations n'est pas encore activée.
              </p>
            </div>
          </div>
        </Panel>
      </div>
    </>
  );
}

export default ProfileSettingsPage;
