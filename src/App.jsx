
import { useState, useEffect } from "react";
import "./App.css";
import Admin from "./admin/admin.jsx";

function App() {
  const [language, setLanguage] = useState("mn");
  const [selectedNews, setSelectedNews] = useState(null);

  // Admin-аас нийтэлсэн мэдээг унших
const [publishedNews, setPublishedNews] = useState(() => {
  try {
    const saved = JSON.parse(
      localStorage.getItem("altaiNews") || "[]"
    );

    return saved.filter(
      item => item.status === "Нийтэлсэн"
    );
  } catch (error) {
    console.error("Мэдээ уншихад алдаа:", error);
    return [];
  }
});

// Мэдээний жагсаалтыг шинэчлэх
useEffect(() => {
  function loadPublishedNews() {
    try {
      const saved = JSON.parse(
        localStorage.getItem("altaiNews") || "[]"
      );

      setPublishedNews(
        saved.filter(
          item => item.status === "Нийтэлсэн"
        )
      );
    } catch (error) {
      console.error("Мэдээ уншихад алдаа:", error);
      setPublishedNews([]);
    }
  }

  window.addEventListener(
    "altaiNewsUpdated",
    loadPublishedNews
  );

  window.addEventListener(
    "storage",
    loadPublishedNews
  );

  return () => {
    window.removeEventListener(
      "altaiNewsUpdated",
      loadPublishedNews
    );

    window.removeEventListener(
      "storage",
      loadPublishedNews
    );
  };
}, []);

  // Admin хуудас
  if (window.location.pathname === "/admin") {
    return <Admin />;
  }

  // Хэлний мэдээлэл
  const content = {
    mn: {
      name: "АЛТАЙ СУМ",
      subtitle: "БАЯН-ӨЛГИЙ АЙМАГ",
      home: "Нүүр хуудас",
      about: "Танилцуулга",
      leaders: "Удирдлага",
      news: "Мэдээ мэдээлэл",
      services: "Төрийн үйлчилгээ",
      contact: "Холбоо барих",
      welcome: "ТАВТАЙ МОРИЛНО УУ",
      description:
        "Ил тод, хариуцлагатай, иргэддээ үйлчилсэн төрийн байгууллага.",
      button: "Дэлгэрэнгүй үзэх",
      aboutTitle: "АЛТАЙ СУМЫН ТАНИЛЦУУЛГА",
      aboutText:
        "Баян-Өлгий аймгийн Алтай сумын Засаг даргын Тамгын газар нь иргэдийнхээ эрх ашиг, сум орон нутгийнхаа хөгжил дэвшлийн төлөө ажилладаг төрийн байгууллага юм.",
      newsTitle: "МЭДЭЭ, МЭДЭЭЛЭЛ",
      newsDesc: "Алтай сумын мэдээ, мэдээлэл",
      servicesTitle: "ТӨРИЙН ҮЙЛЧИЛГЭЭ",
      servicesDesc: "Иргэдэд зориулсан төрийн үйлчилгээ",
      leadersTitle: "УДИРДЛАГА",
      leadersDesc: "Засаг даргын мэдээлэл",
      leaderPlaceholder:
        "Засаг даргын зураг, намтар болон танилцуулгыг энд байрлуулна.",
      readMore: "Дэлгэрэнгүй",
      sample: "ЖИШЭЭ МЭДЭЭ",
      backNews: "Мэдээ рүү буцах",
      noNews: "Одоогоор нийтэлсэн мэдээ байхгүй байна.",
      service1: "Иргэдийн өргөдөл, гомдол",
      service2: "Төрийн үйлчилгээний мэдээлэл",
      service3: "Ил тод байдал",
      service4: "Шийдвэр, захирамж",
      address: "Баян-Өлгий аймаг, Алтай сум",
      copyright: "Бүх эрх хуулиар хамгаалагдсан."
    },

    kz: {
      name: "АЛТАЙ АУДАНЫ",
      subtitle: "БАЯН-ӨЛГИЙ АЙМАҒЫ",
      home: "Басты бет",
      about: "Біз туралы",
      leaders: "Басшылық",
      news: "Жаңалықтар",
      services: "Мемлекеттік қызмет",
      contact: "Байланыс",
      welcome: "ҚОШ КЕЛДІҢІЗ",
      description:
        "Ашық, жауапты және халыққа қызмет ететін мемлекеттік мекеме.",
      button: "Толығырақ",
      aboutTitle: "АЛТАЙ АУДАНЫ ТУРАЛЫ",
      aboutText:
        "Баян-Өлгий аймағы Алтай ауданы әкімінің аппараты тұрғындардың мүддесі мен ауданның дамуы үшін жұмыс істейтін мемлекеттік мекеме.",
      newsTitle: "ЖАҢАЛЫҚТАР",
      newsDesc: "Алтай ауданының жаңалықтары",
      servicesTitle: "МЕМЛЕКЕТТІК ҚЫЗМЕТ",
      servicesDesc: "Тұрғындарға арналған мемлекеттік қызметтер",
      leadersTitle: "БАСШЫЛЫҚ",
      leadersDesc: "Аудан әкімінің мәліметі",
      leaderPlaceholder:
        "Әкімнің суреті, өмірбаяны және таныстырылымы осында орналастырылады.",
      readMore: "Толығырақ",
      sample: "ҮЛГІ ЖАҢАЛЫҚ",
      backNews: "Жаңалықтарға оралу",
      noNews: "Әзірге жарияланған жаңалық жоқ.",
      service1: "Тұрғындардың өтініштері",
      service2: "Мемлекеттік қызмет туралы ақпарат",
      service3: "Ашықтық",
      service4: "Шешімдер мен өкімдер",
      address: "Баян-Өлгий аймағы, Алтай ауданы",
      copyright: "Барлық құқықтар заңмен қорғалған."
    }
  };

  const t = content[language];

  // Жишээ мэдээнүүд
  const sampleNews = [
    {
      id: "sample1",
      number: "01",
      title:
        language === "mn"
          ? "Алтай сумын хөгжил, бүтээн байгуулалт"
          : "Алтай ауданының дамуы мен құрылыс жұмыстары",
      description:
        language === "mn"
          ? "Сум орон нутгийн хөгжил, бүтээн байгуулалтын талаарх мэдээлэл."
          : "Ауданның дамуы мен құрылыс жұмыстары туралы ақпарат.",
      content:
        language === "mn"
          ? "Алтай сумын хөгжил, бүтээн байгуулалтын талаарх жишээ мэдээлэл."
          : "Алтай ауданының дамуы мен құрылыс жұмыстары туралы үлгі ақпарат.",
      image: "/images/altai.jpg",
      category: t.sample,
      date: ""
    },
    {
      id: "sample2",
      number: "02",
      title:
        language === "mn"
          ? "Иргэдэд хүргэх төрийн үйлчилгээ"
          : "Тұрғындарға көрсетілетін мемлекеттік қызметтер",
      description:
        language === "mn"
          ? "Төрийн үйлчилгээний талаарх мэдээлэл, зөвлөмж."
          : "Мемлекеттік қызметтер туралы ақпарат пен кеңестер.",
      content:
        language === "mn"
          ? "Иргэдэд хүргэх төрийн үйлчилгээний талаарх жишээ мэдээлэл."
          : "Тұрғындарға арналған мемлекеттік қызметтер туралы үлгі ақпарат.",
      image: "/images/altai.jpg",
      category: t.sample,
      date: ""
    },
    {
      id: "sample3",
      number: "03",
      title:
        language === "mn"
          ? "Сумын нийгэм, эдийн засгийн хөгжил"
          : "Ауданның әлеуметтік-экономикалық дамуы",
      description:
        language === "mn"
          ? "Алтай сумын нийгэм, эдийн засгийн хөгжлийн мэдээлэл."
          : "Алтай ауданының әлеуметтік-экономикалық дамуы туралы ақпарат.",
      content:
        language === "mn"
          ? "Алтай сумын нийгэм, эдийн засгийн хөгжлийн талаарх жишээ мэдээлэл."
          : "Алтай ауданының әлеуметтік-экономикалық дамуы туралы үлгі ақпарат.",
      image: "/images/altai.jpg",
      category: t.sample,
      date: ""
    }
  ];

  // Admin-аас нийтэлсэн мэдээг харуулах
  const news =
    publishedNews.length > 0
      ? publishedNews.map((item, index) => ({
          id: item.id,
          number: String(index + 1).padStart(2, "0"),

          title:
            language === "mn"
              ? item.title
              : item.titleKz || item.title,

          description:
            language === "mn"
              ? item.content
              : item.contentKz || item.content,

          content:
            language === "mn"
              ? item.content
              : item.contentKz || item.content,

          image: item.image || "/images/altai.jpg",
          category: item.category,
          date: item.date
        }))
      : sampleNews;

  // Төрийн үйлчилгээ
  const services = [
    { number: "01", icon: "✉", title: t.service1 },
    { number: "02", icon: "▣", title: t.service2 },
    { number: "03", icon: "◈", title: t.service3 },
    { number: "04", icon: "▤", title: t.service4 }
  ];

  return (
    <div className="website">

      {/* HEADER */}
      <header className="header">
        <div className="header-inner">

          <a href="#home" className="brand">

            <div className="brand-logo">
              <img
                src="/images/altai-logo.png"
                alt="Алтай сумын сүлд"
              />
            </div>

            <div className="brand-text">
              <strong>{t.name}</strong>
              <span>ЗАСАГ ДАРГЫН ТАМГЫН ГАЗАР</span>
            </div>

          </a>

          <nav className="navigation">
            <a href="#home">{t.home}</a>
            <a href="#about">{t.about}</a>
            <a href="#leaders">{t.leaders}</a>
            <a href="#news">{t.news}</a>
            <a href="#services">{t.services}</a>
            <a href="#contact">{t.contact}</a>
            <a href="/admin" className="admin-login-btn">
             Admin login
            </a>
          </nav>

          <div className="language-switch">

            <button
              className={language === "mn" ? "active" : ""}
              onClick={() => {
                setLanguage("mn");
                setSelectedNews(null);
              }}
            >
              MN
            </button>

            <button
              className={language === "kz" ? "active" : ""}
              onClick={() => {
                setLanguage("kz");
                setSelectedNews(null);
              }}
            >
              KZ
            </button>

          </div>

        </div>
      </header>

      <main>

        {/* HERO */}
        <section className="hero" id="home">

          <div className="hero-content">

            <span className="hero-subtitle">
              {t.subtitle}
            </span>

            <h1>{t.name}</h1>

            <div className="gold-line"></div>

            <h2>{t.welcome}</h2>

            <p>{t.description}</p>

            <a href="#about" className="main-button">
              {t.button} →
            </a>

          </div>

          <div className="hero-bottom">
            <span>ALTAI SOUM</span>
            <span>OFFICIAL WEBSITE</span>
          </div>

        </section>

        {/* ABOUT */}
        <section className="section about" id="about">

          <div className="section-label">
            01 — ABOUT US
          </div>

          <h2>{t.aboutTitle}</h2>

          <div className="gold-line"></div>

          <p>{t.aboutText}</p>

        </section>

        {/* NEWS */}
        <section className="section news" id="news">

          {selectedNews ? (

            /* NEWS DETAIL */
            <div className="news-detail">

              <button
                className="news-back-button"
                onClick={() => setSelectedNews(null)}
              >
                ← {t.backNews}
              </button>

              <div className="news-detail-image">

                <img
                  src={selectedNews.image}
                  alt={selectedNews.title}
                />

              </div>

              <div className="news-detail-content">

                <small>
                  {selectedNews.category}
                  {selectedNews.date
                    ? ` · ${selectedNews.date}`
                    : ""}
                </small>

                <h1>{selectedNews.title}</h1>

                <div className="gold-line"></div>

                <p>
                  {selectedNews.content}
                </p>

              </div>

            </div>

          ) : (

            /* NEWS LIST */
            <>

              <div className="section-label">
                02 — LATEST NEWS
              </div>

              <h2>{t.newsTitle}</h2>

              <p>{t.newsDesc}</p>

              {news.length === 0 ? (

                <p>{t.noNews}</p>

              ) : (

                <div className="news-grid">

                  {news.map((item) => (

                    <article
                      className="news-card"
                      key={item.id}
                    >

                      <div className="news-image">

                        <img
                          src={item.image}
                          alt={item.title}
                        />

                        <span>{item.number}</span>

                      </div>

                      <div className="news-info">

                        <small>
                          {item.category || t.sample}
                          {item.date ? ` · ${item.date}` : ""}
                        </small>

                        <h3>{item.title}</h3>

                        <p>{item.description}</p>

                        <button
                          type="button"
                          className="news-read-more"
                          onClick={() => {
                            setSelectedNews(item);
                            document.getElementById("news")
                              ?.scrollIntoView({
                                behavior: "smooth"
                              });
                          }}
                        >
                          {t.readMore} →
                        </button>

                      </div>

                    </article>

                  ))}

                </div>

              )}

            </>

          )}

        </section>

        {/* LEADERSHIP */}
        <section className="section leadership" id="leaders">

          <div className="section-label">
            03 — LEADERSHIP
          </div>

          <h2>{t.leadersTitle}</h2>

          <p>{t.leadersDesc}</p>

          <div className="leader-card">

            <div className="leader-photo">
              А
            </div>

            <div className="leader-info">

              <span>OFFICIAL INFORMATION</span>

              <h3>{t.leadersTitle}</h3>

              <p>{t.leaderPlaceholder}</p>

              <small>
                {language === "mn"
                  ? "Мэдээлэл удахгүй нэмэгдэнэ."
                  : "Ақпарат кейін қосылады."}
              </small>

            </div>

          </div>

        </section>

        {/* SERVICES */}
        <section className="section services" id="services">

          <div className="section-label">
            04 — PUBLIC SERVICES
          </div>

          <h2>{t.servicesTitle}</h2>

          <p>{t.servicesDesc}</p>

          <div className="service-grid">

            {services.map((service) => (

              <div
                className="service-card"
                key={service.number}
              >

                <span className="service-icon">
                  {service.icon}
                </span>

                <small>{service.number}</small>

                <h3>{service.title}</h3>

                <a href="#contact">
                  {t.readMore} →
                </a>

              </div>

            ))}

          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer" id="contact">

        <div>
          <h2>{t.name}</h2>
          <p>{t.address}</p>
          <p>Засаг даргын Тамгын газар</p>
        </div>

        <div>
          <h3>{t.contact}</h3>
          <p>{t.address}</p>
          <p>
            Албан ёсны холбоо барих мэдээлэл удахгүй нэмэгдэнэ.
          </p>
        </div>

        <div className="copyright">
          © 2026 ALTAI SOUM. {t.copyright}
        </div>

      </footer>

    </div>
  );
}

export default App;
