import { GraduationCap, Lightbulb, PenTool, Users, BookOpen, Presentation } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Services() {
  const { t } = useTranslation();
  const servicesData = t('services.list', { returnObjects: true });
  const icons = [ <GraduationCap size={20}/>, <Lightbulb size={20}/>, <PenTool size={20}/>, <Users size={20}/>, <BookOpen size={20}/>, <Presentation size={20}/> ];

  return (
    <div className="animate-fade-in">
      <h1 className="page-title">{t('services.title')}</h1>
      <p className="page-subtitle">{t('services.sub')}</p>

      <div className="grid-3">
        {servicesData.map((srv, i) => (
          <div className="card" key={i}>
            <div className="card-icon" style={{background: 'var(--dark-block)', color: 'white'}}>{icons[i]}</div>
            <h3 style={{marginBottom: '10px'}}>{srv.title}</h3>
            <p style={{fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '15px'}}>{srv.desc}</p>
            <ul style={{listStylePosition: 'inside', color: 'var(--text-main)'}}>
              {srv.items.map((item, j) => (
                <li key={j} style={{marginBottom: '6px', fontSize: '0.85rem'}}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="dark-block">
        <h2>{t('services.cta_title')}</h2>
        <p style={{marginBottom: '25px', color: '#cbd5e1'}}>{t('services.cta_desc')}</p>
        <Link to="/contact" style={{textDecoration: 'none'}}>
          <button className="btn-solid" style={{background: 'white', color: 'var(--dark-block)'}}>{t('services.cta_btn')}</button>
        </Link>
      </div>
    </div>
  );
}