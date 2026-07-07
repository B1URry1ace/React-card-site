import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  ru: {
    translation: {
      layout: {
        name: "Олейникова Наталья Георгиевна", role: "Старший преподаватель кафедры рисунка", uni: "Южный федеральный университет",
        nav_about: "О преподавателе", nav_services: "Услуги", nav_contact: "Обратная связь"
      },
      about: {
        loc: "Ростов-на-Дону, Южный федеральный университет", title: "О преподавателе",
        desc: "Опытный преподаватель с более чем 20-летним стажем работы в области художественного образования. Специализируется на академическом рисунке и дизайне. Автор множества учебных программ и выставочных проектов.",
        dl: "Скачать портфолио", ach_title: "Достижения и опыт", exp_title: "Области экспертизы",
        ach: [
          {year: "1996-2002", title: "Образование", desc: "Окончила РГПУ, ХГФ"},
          {year: "2002-2003", title: "Методист", desc: "Методист заочного отделения РГПУ, ХГФ"},
          {year: "2003 - н.в.", title: "Преподаватель", desc: "Академия архитектуры и искусств ЮФУ"},
          {year: "2006", title: "Кандидат СХР", desc: "Кандидат Союза Художников России"},
          {year: "2010-2021", title: "Разработка программ", desc: "УМК для специальности \"Дизайн\""},
          {year: "2021", title: "Персональная выставка", desc: "Выставка работ «Живопись»"}
        ],
        exp: [
          {title: "Рисунок", desc: "Академический рисунок"},
          {title: "Дизайн интерьера", desc: "Проектирование пространств"},
          {title: "Графический дизайн", desc: "Визуальные коммуникации"},
          {title: "Дизайн костюма", "desc": "Модное проектирование"},
          {title: "Живопись", desc: "Художественные работы"},
          {title: "Методика преподавания", desc: "Разработка программ"}
        ]
      },
      services: {
        title: "Услуги", sub: "Комплексное обучение и экспертные консультации",
        list: [
          {title: "Преподавание рисунка", desc: "Академический рисунок для студентов различных направлений дизайна. Индивидуальный подход к каждому.", items: ["Основы композиции и построения", "Глубинная перспектива", "Работа со светотенью", "Академическая работа с натуры"]},
          {title: "Консультации по дизайну", desc: "Профессиональные консультации: от идеи до реализации проекта. Формирование визуальной концепции.", items: ["Дизайн интерьера", "Графический дизайн", "Дизайн костюма", "Портфолио-ревью"]},
          {title: "Мастер-классы по живописи", desc: "Практические занятия по живописи. Подходит как для начинающих, так и для тех, кто хочет повысить квалификацию.", items: ["Масляная и акриловая живопись", "Акварельные техники", "Работа с цветом", "Сложная композиция"]},
          {title: "Подготовка к поступлению", desc: "Подготовка абитуриентов к прохождению творческих испытаний в архитектурные и художественные вузы.", items: ["Экзаменационный рисунок головы", "Живописный натюрморт", "Декоративная композиция", "Сборка портфолио"]},
          {title: "Разработка программ", desc: "Создание учебно-методических комплексов (УМК) и специализированных программ для вузов и ссузов.", items: ["Программы курсов по дизайну", "Методические рекомендации", "Составление учебных пособий"]},
          {title: "Творческое консультирование", desc: "Экспертная помощь в развитии личных художественных инициатив, отбора работ и организации выставок.", items: ["Кураторство проектов", "Подготовка к выставкам", "Развитие авторского стиля"]}
        ],
        cta_title: "Заинтересовались услугами?", cta_desc: "Давайте обсудим детали вашей задачи, график занятий или формат консультации.", cta_btn: "Написать преподавателю"
      },
      contact: {
        title: "Обратная связь", sub: "Буду рада ответить на ваши вопросы и обсудить возможности сотрудничества",
        where: "Где меня найти", where_desc: "Южный федеральный университет\nг. Ростов-на-Дону\nКафедра рисунка",
        email: "Email для связи", time: "Время приема", time_desc: "Пн-Пт: 9:00 - 17:00\nСб-Вс: по договоренности",
        form_title: "Написать сообщение",
        name: "Ваше имя *", name_ph: "Иван Иванов",
        mail: "Email *", mail_ph: "ivan@example.com",
        phone: "Телефон", phone_ph: "+7 (900) 123-45-67",
        msg: "Сообщение *", msg_ph: "Опишите ваш вопрос...",
        btn: "Отправить сообщение", success: "Сообщение успешно отправлено!", error: "Ошибка!",
        social_vk: "ВКонтакте",
        social_tg: "Телеграм",
        social_max: "Макс"
      }
    }
  },
  en: {
    translation: {
      layout: {
        name: "Oleinikova Natalia Georgievna", role: "Senior Lecturer, Department of Drawing", uni: "Southern Federal University",
        nav_about: "About", nav_services: "Services", nav_contact: "Contact"
      },
      about: {
        loc: "Rostov-on-Don, Southern Federal University", title: "About Teacher",
        desc: "An experienced teacher with over 20 years of work in artistic education. Specializes in academic drawing and design. Author of numerous educational programs and exhibition projects.",
        dl: "Download Portfolio", ach_title: "Achievements & Experience", exp_title: "Areas of Expertise",
        ach: [
          {year: "1996-2002", title: "Education", desc: "Graduated from RSPU, Faculty of Art and Graphic"},
          {year: "2002-2003", title: "Methodist", desc: "Methodist of the Correspondence Dept, RSPU"},
          {year: "2003 - pres.", title: "Lecturer", desc: "Academy of Architecture and Arts, SFedU"},
          {year: "2006", title: "Candidate, Artists' Union", desc: "Candidate of the Artists' Union of Russia"},
          {year: "2010-2021", title: "Program Development", desc: "Methodical complexes for 'Design'"},
          {year: "2021", title: "Solo Exhibition", desc: "Exhibition of works 'Painting'"}
        ],
        exp: [
          {title: "Drawing", desc: "Academic drawing"},
          {title: "Interior Design", desc: "Space planning & design"},
          {title: "Graphic Design", desc: "Visual communications"},
          {title: "Fashion Design", desc: "Costume design"},
          {title: "Painting", desc: "Artworks"},
          {title: "Teaching Methodology", desc: "Course program development"}
        ]
      },
      services: {
        title: "Services", sub: "Comprehensive education and expert consulting in art and design",
        list: [
          {title: "Teaching Drawing", desc: "Academic drawing for students of various design fields. Individual approach to complex form analysis.", items: ["Composition basics", "Deep perspective", "Chiaroscuro techniques", "Life drawing"]},
          {title: "Design Consulting", desc: "Professional consulting: from idea to project implementation. Visual concept formation.", items: ["Interior design", "Graphic design", "Fashion design", "Portfolio review"]},
          {title: "Painting Masterclasses", desc: "Practical painting classes with various mediums. Suitable for beginners and advanced artists.", items: ["Oil and acrylic painting", "Watercolor techniques", "Color theory", "Complex compositions"]},
          {title: "Exam Preparation", desc: "Comprehensive preparation for creative entrance exams in architectural and art universities.", items: ["Head drawing exam", "Still life painting", "Decorative composition", "Strong portfolio building"]},
          {title: "Program Development", desc: "Creation of educational methodical complexes and specialized programs for art colleges.", items: ["Design course curricula", "Methodological guides", "Textbook compiling"]},
          {title: "Creative Consulting", desc: "Expert assistance in personal art initiatives, artwork selection, and exhibitions.", items: ["Special projects curation", "Exhibition prep", "Author's style development"]}
        ],
        cta_title: "Interested in Services?", cta_desc: "Let's discuss the details of your goals, class schedule, or consulting format.", cta_btn: "Write to Teacher"
      },
      contact: {
        title: "Contact", sub: "I will be glad to answer your questions and discuss collaboration opportunities",
        where: "Where to find me", where_desc: "Southern Federal University\nRostov-on-Don\nDepartment of Drawing",
        email: "Contact Email", time: "Reception Hours", time_desc: "Mon-Fri: 9:00 - 17:00\nSat-Sun: By appointment",
        form_title: "Send a Message",
        name: "Your Name *", name_ph: "John Doe",
        mail: "Email *", mail_ph: "john@example.com",
        phone: "Phone", phone_ph: "+1 (234) 567-890",
        msg: "Message *", msg_ph: "Describe your question...",
        btn: "Send Message", success: "Message sent successfully!", error: "Error occurred!",
        social_vk: "VK",
        social_tg: "Telegram",
        social_max: "MAX"
      }
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'ru', // язык по умолчанию
  fallbackLng: 'ru',
  interpolation: { escapeValue: false }
});

export default i18n;