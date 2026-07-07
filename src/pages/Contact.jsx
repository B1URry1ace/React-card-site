import './Contact.css';
import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { MapPin, Mail, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Contact() {
  const { t } = useTranslation();
  const form = useRef();
  const [isSent, setIsSent] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    
    // Используем переменные окружения Vite
    emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      form.current,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
      .then(() => {
        setIsSent(true);
        form.current.reset(); // Очищаем форму после успешной отправки
      }, () => alert(t('contact.error')));
  };

  return (
    <div className="animate-fade-in">
      <h1 className="page-title">{t('contact.title')}</h1>
      <p className="page-subtitle">{t('contact.sub')}</p>

      <div className="contact-layout">
        <div className="contact-info">
          
          <div className="card" style={{display: 'flex', gap: '20px'}}>
            <div className="card-icon" style={{margin: 0}}><MapPin size={20}/></div>
            <div>
              <h4 style={{marginBottom: '5px'}}>{t('contact.where')}</h4>
              <p style={{fontSize: '0.9rem', color: 'var(--text-muted)', whiteSpace: 'pre-line'}}>{t('contact.where_desc')}</p>
            </div>
          </div>
          
          <div className="card" style={{display: 'flex', gap: '20px'}}>
            <div className="card-icon" style={{margin: 0}}><Mail size={20}/></div>
            <div>
              <h4 style={{marginBottom: '5px'}}>{t('contact.email')}</h4>
              <p style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>oleynikova@sfedu.ru</p>
            </div>
          </div>

          <div className="card dark-block" style={{marginTop: 0, textAlign: 'left', padding: '30px'}}>
            <h4 style={{marginBottom: '10px'}}>{t('contact.time')}</h4>
            <p style={{fontSize: '0.9rem', color: '#cbd5e1', whiteSpace: 'pre-line'}}>{t('contact.time_desc')}</p>
          </div>

          {/* Блок мессенджеров */}
          <div className="socials-wrapper" style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '50px' }}>
            <a href="https://VK.com" className="social-link" target="_blank" rel="noreferrer">
              <div className="social-icon vk">VK</div>
              <span>{t('contact.social_vk')}</span>
            </a>
            <a href="https://t.me" className="social-link" target="_blank" rel="noreferrer">
              <div className="social-icon tg"><Send size={24} strokeWidth={1.5}/></div>
              <span>{t('contact.social_tg')}</span>
            </a>
            <a href="https://web.max.ru" className="social-link" target="_blank" rel="noreferrer">
              <div className="social-icon max">Max</div>
              <span>{t('contact.social_max')}</span>
            </a>
          </div>
          
        </div>

        <div className="card contact-form-card">
          <h3 style={{marginBottom: '20px'}}>{t('contact.form_title')}</h3>
          <form ref={form} onSubmit={sendEmail}>
            <div className="form-row">
              <div className="form-group" style={{flex: 1}}>
                <label>{t('contact.name')}</label>
                <input type="text" name="user_name" placeholder={t('contact.name_ph')} required />
              </div>
              <div className="form-group" style={{flex: 1}}>
                <label>{t('contact.mail')}</label>
                <input type="email" name="user_email" placeholder={t('contact.mail_ph')} required />
              </div>
            </div>
            <div className="form-group">
              <label>{t('contact.phone')}</label>
              <input type="tel" name="user_phone" placeholder={t('contact.phone_ph')} />
            </div>
            <div className="form-group">
              <label>{t('contact.msg')}</label>
              <textarea name="message" rows="5" placeholder={t('contact.msg_ph')} required></textarea>
            </div>
            <button type="submit" className="btn-solid" style={{width: '100%', justifyContent: 'center'}}>
              <Send size={18} /> {t('contact.btn')}
            </button>
            {isSent && <p className="success-msg">{t('contact.success')}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}