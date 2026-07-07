import './About.css';
import { Download, GraduationCap, Briefcase, BookOpen, Award, FileText, Image } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function About() {
  const { t } = useTranslation();
  
  // Достаем массив переводов из файла i18n
  const achievData = t('about.ach', { returnObjects: true });
  const expData = t('about.exp', { returnObjects: true });

  const icons = [ <GraduationCap size={20}/>, <Briefcase size={20}/>, <BookOpen size={20}/>, <Award size={20}/>, <FileText size={20}/>, <Image size={20}/> ];

  return (
    <div className="animate-fade-in">
      <div style={{textAlign: 'center', marginBottom: '50px'}}>
        <img src="/avatar.png" alt="Profile" className="avatar-img"/>
        <h1>{t('layout.name')}</h1>
        <p style={{color: 'var(--text-muted)', marginTop: '10px'}}>{t('layout.role')}</p>
        <p style={{color: 'var(--text-muted)', fontSize: '0.9rem'}}>{t('about.loc')}</p>
      </div>

      <div className="card hero-card">
        <div>
          <h3>{t('about.title')}</h3>
          <p style={{marginTop: '15px', color: 'var(--text-muted)', maxWidth: '800px'}}>
            {t('about.desc')}
          </p>
        </div>
        <a href="/portfolio.pdf" download className="btn-soft">
          <Download size={16} /> {t('about.dl')}
        </a>
      </div>

      <h3 style={{marginTop: '50px', marginBottom: '20px'}}>{t('about.ach_title')}</h3>
      <div className="grid-3">
        {achievData.map((item, index) => (
          <div className="card" key={index}>
            <div style={{display: 'flex', gap: '15px', alignItems: 'center', marginBottom: '15px'}}>
              <div className="card-icon" style={{margin: 0}}>{icons[index]}</div>
              <span className="badge">{item.year}</span>
            </div>
            <h4>{item.title}</h4>
            <p style={{fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '8px'}}>{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="dark-block" style={{textAlign: 'left'}}>
        <h3 style={{marginBottom: '30px'}}>{t('about.exp_title')}</h3>
        <div className="expertise-grid">
          {expData.map((exp, index) => (
            <div key={index}>
              <h4 style={{marginBottom: '5px'}}>{exp.title}</h4>
              <span style={{color: '#94a3b8', fontSize: '0.9rem'}}>{exp.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}