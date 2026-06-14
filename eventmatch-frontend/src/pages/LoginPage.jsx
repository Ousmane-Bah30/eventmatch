import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';
import { useEventmatch } from '../context/useEventmatch';

const ROLE_HOME = {
  admin: '/admin',
  organizer: '/organisateur',
  user: '/utilisateur',
};

function LoginPage() {
  const navigate = useNavigate();
  const { login, register } = useEventmatch();
  const [tab, setTab] = useState('login'); // 'login' | 'register'
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Login form
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });

  // Register form
  const [registerForm, setRegisterForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user',
    organization: '',
  });

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = await login(loginForm.email, loginForm.password);
    setLoading(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    navigate(ROLE_HOME[result.user.role] ?? '/utilisateur', { replace: true });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    if (registerForm.password !== registerForm.confirmPassword) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }
    if (registerForm.password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères.');
      return;
    }
    setLoading(true);
    const result = await register(registerForm);
    setLoading(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    navigate(ROLE_HOME[result.user.role] ?? '/utilisateur', { replace: true });
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Logo */}
        <div className="auth-logo">
          <Icon name="calendar" size={28} />
          <span>EventMatch GN</span>
        </div>

        <p className="auth-tagline">La plateforme événementielle de Guinée</p>

        {/* Tabs */}
        <div className="auth-tabs">
          <button
            className={`auth-tab ${tab === 'login' ? 'active' : ''}`}
            onClick={() => { setTab('login'); setError(''); }}
            type="button"
          >
            Connexion
          </button>
          <button
            className={`auth-tab ${tab === 'register' ? 'active' : ''}`}
            onClick={() => { setTab('register'); setError(''); }}
            type="button"
          >
            Inscription
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="auth-error">
            <Icon name="x" size={14} />
            {error}
          </div>
        )}

        {/* Login Form */}
        {tab === 'login' && (
          <form className="auth-form" onSubmit={handleLogin}>
            <label>
              Adresse email
              <input
                type="email"
                placeholder="vous@exemple.com"
                value={loginForm.email}
                onChange={(e) => setLoginForm((f) => ({ ...f, email: e.target.value }))}
                required
                autoComplete="email"
              />
            </label>
            <label>
              Mot de passe
              <input
                type="password"
                placeholder="••••••••"
                value={loginForm.password}
                onChange={(e) => setLoginForm((f) => ({ ...f, password: e.target.value }))}
                required
                autoComplete="current-password"
              />
            </label>
            <button className="auth-submit" type="submit" disabled={loading}>
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
            <p className="auth-switch">
              Pas encore de compte ?{' '}
              <button type="button" onClick={() => { setTab('register'); setError(''); }}>
                S&apos;inscrire
              </button>
            </p>
          </form>
        )}

        {/* Register Form */}
        {tab === 'register' && (
          <form className="auth-form" onSubmit={handleRegister}>
            <label>
              Nom complet
              <input
                type="text"
                placeholder="Prénom Nom"
                value={registerForm.name}
                onChange={(e) => setRegisterForm((f) => ({ ...f, name: e.target.value }))}
                required
                autoComplete="name"
              />
            </label>
            <label>
              Adresse email
              <input
                type="email"
                placeholder="vous@exemple.com"
                value={registerForm.email}
                onChange={(e) => setRegisterForm((f) => ({ ...f, email: e.target.value }))}
                required
                autoComplete="email"
              />
            </label>
            <label>
              Je suis un(e)
              <select
                value={registerForm.role}
                onChange={(e) => setRegisterForm((f) => ({ ...f, role: e.target.value }))}
              >
                <option value="user">Utilisateur — je cherche des événements</option>
                <option value="organizer">Organisateur — je crée des événements</option>
              </select>
            </label>
            {registerForm.role === 'organizer' && (
              <label>
                Organisation / Structure
                <input
                  type="text"
                  placeholder="Nom de votre organisation"
                  value={registerForm.organization}
                  onChange={(e) => setRegisterForm((f) => ({ ...f, organization: e.target.value }))}
                />
              </label>
            )}
            <label>
              Mot de passe
              <input
                type="password"
                placeholder="Minimum 6 caractères"
                value={registerForm.password}
                onChange={(e) => setRegisterForm((f) => ({ ...f, password: e.target.value }))}
                required
                autoComplete="new-password"
              />
            </label>
            <label>
              Confirmer le mot de passe
              <input
                type="password"
                placeholder="••••••••"
                value={registerForm.confirmPassword}
                onChange={(e) => setRegisterForm((f) => ({ ...f, confirmPassword: e.target.value }))}
                required
                autoComplete="new-password"
              />
            </label>
            <button className="auth-submit" type="submit" disabled={loading}>
              {loading ? 'Création...' : 'Créer mon compte'}
            </button>
            <p className="auth-switch">
              Déjà un compte ?{' '}
              <button type="button" onClick={() => { setTab('login'); setError(''); }}>
                Se connecter
              </button>
            </p>
          </form>
        )}
      </div>

      {/* Background decoration */}
      <div className="auth-bg" aria-hidden="true">
        <div className="auth-blob auth-blob-1" />
        <div className="auth-blob auth-blob-2" />
        <div className="auth-blob auth-blob-3" />
      </div>
    </div>
  );
}

export default LoginPage;
