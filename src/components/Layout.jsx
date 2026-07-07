import './Layout.css';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { Mail, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Layout() {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'ru' ? 'en' : 'ru');
  };

  return (
    <div className="app-container">
      <header>
        <div className="header-content">
          <Link to="/" className="logo-area group">
            <img src="/avatar.png" alt="Avatar" className="header-avatar" />
            <div className="logo-text">
              <h3>{t('layout.name')}</h3>
              <span>{t('layout.role')}</span>
            </div>
          </Link>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
            
            {/* Блок меню */}
            <nav className="nav-links">
              <NavLink to="/">{t('layout.nav_about')}</NavLink>
              <NavLink to="/services">{t('layout.nav_services')}</NavLink>
              {/* Ссылка "Обратная связь" с иконкой */}
              <NavLink to="/contact" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Mail size={16} /> {t('layout.nav_contact')}
              </NavLink>
            </nav>
            
            {/* Кнопка смены языка */}
            <button onClick={toggleLanguage} className="lang-switcher">
              <Globe size={16} /> 
              {i18n.language.toUpperCase()}
            </button>

          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <p>© 2026 {t('layout.name')}</p>
        <p>{t('layout.uni')}</p>
      </footer>
    </div>
  );
}