
import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "firebase/auth";

import { auth } from "../firebase";

import { useEffect, useState } from "react";
import "./admin.css";
import NewsManager from "./NewsManager.jsx";
const ADMIN_EMAIL = "jaku51137@gmail.com";
const sampleNews = [
  {
    id: 1,
    title: "Алтай сумын хөгжлийн мэдээлэл",
    status: "Ноорог"
  },
  {
    id: 2,
    title: "Иргэдэд хүргэх төрийн үйлчилгээ",
    status: "Ноорог"
  }
];

function Admin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loggedIn, setLoggedIn] = useState(false);

useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, async (user) => {
    if (
      user &&
      user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()
    ) {
      setLoggedIn(true);
      setError("");
    } else {
      setLoggedIn(false);

      if (user) {
        await signOut(auth);
        setError("Танд админ эрх байхгүй байна!");
      }
    }
  });

  return () => unsubscribe();
}, []);

  const [error, setError] = useState("");
  const [activePage, setActivePage] = useState("dashboard");

  const [news, setNews] = useState(() => {
    try {
      const saved = localStorage.getItem("altaiNews");
      return saved ? JSON.parse(saved) : sampleNews;
    } catch {
      return sampleNews;
    }
  });

  // Мэдээний жагсаалтыг хадгалах
  useEffect(() => {
    localStorage.setItem("altaiNews", JSON.stringify(news));
  }, [news]);

 async function handleLogin(e) {
  e.preventDefault();

  try {
    await signInWithEmailAndPassword(
      auth,
      username.trim(),
      password
    );

    setError("");
  } catch (error) {
  console.error("Firebase login error:", error.code);
  setError(error.code);
}
}

  function handleNewsSaved() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("altaiNews") || "[]"
    );

    setNews(saved);
  } catch (error) {
    console.error("Мэдээ унших алдаа:", error);
    setNews([]);
  }
}



  function deleteNews(id) {
    if (window.confirm("Энэ мэдээг устгах уу?")) {
      const updated = news.filter(item => item.id !== id);
      setNews(updated);
    }
  }

  async function logout() {
  try {
    await signOut(auth);

    setError("");
    setUsername("");
    setPassword("");
    setActivePage("dashboard");

  } catch (error) {
    console.error("Гарах алдаа:", error);
    setError("Системээс гарахад алдаа гарлаа.");
  }
}
  if (!loggedIn) {
    return (
      <div className="admin-page">
        <div className="admin-login">
          <div className="admin-logo">А</div>

          <h1>АЛТАЙ СУМ</h1>
          <p>ЗАСАГ ДАРГЫН ТАМГЫН ГАЗАР</p>

          <h2>АДМИН НЭВТРЭХ</h2>

          <form onSubmit={handleLogin}>
            <label>Имэйл хаяг</label>

            <input
                type="email"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="example@gmail.com"
                required
            />

            <label>Нууц үг</label>

            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Нууц үгээ оруулна уу"
              required
            />

            {error && (
              <div className="admin-error">{error}</div>
            )}

            <button type="submit">НЭВТРЭХ →</button>
          </form>

          <a href="/" className="back-home">
            ← Нүүр хуудас руу буцах
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <aside className="dashboard-sidebar">

        <div className="dashboard-brand">
          <div className="admin-logo">А</div>

          <div>
            <strong>АЛТАЙ СУМ</strong>
            <small>ADMIN PANEL</small>
          </div>
        </div>

        <nav className="dashboard-nav">

          <a
            href="#dashboard"
            onClick={() => setActivePage("dashboard")}
          >
            ▦ Хяналтын самбар
          </a>

          <a
            href="#news-management"
            onClick={() => setActivePage("news")}
          >
            ▤ Мэдээ мэдээлэл
          </a>

          <a
            href="#documents"
            onClick={() => setActivePage("documents")}
          >
            ▣ Баримт бичиг
          </a>

          <a
            href="#services-management"
            onClick={() => setActivePage("services")}
          >
            ◇ Төрийн үйлчилгээ
          </a>

          <a
            href="#settings"
            onClick={() => setActivePage("settings")}
          >
            ⚙ Тохиргоо
          </a>

        </nav>

        <button
          className="logout-button"
          onClick={logout}
        >
          Гарах ↗
        </button>

      </aside>

      {/* MAIN CONTENT */}
      <main className="dashboard-main">

        {activePage === "dashboard" && (
          <>
            <header className="dashboard-header">
              <div>
                <h1>Хяналтын самбар</h1>
                <p>Алтай сумын веб сайтын удирдлага</p>
              </div>

              <a href="/" className="site-link">
                Сайт үзэх ↗
              </a>
            </header>

            <div className="dashboard-stats">

              <div className="stat-card">
                <span>НИЙТ МЭДЭЭ</span>
                <strong>{news.length}</strong>
              </div>

              <div className="stat-card">
                <span>БАРИМТ БИЧИГ</span>
                <strong>0</strong>
              </div>

              <div className="stat-card">
                <span>ҮЙЛЧИЛГЭЭ</span>
                <strong>4</strong>
              </div>

            </div>

            <section className="dashboard-section">

              <h2>Мэдээ мэдээлэл удирдах</h2>
              <p>Шинэ мэдээ нэмэх, засах, устгах боломжтой.</p>

              <button
                className="news-form"
                type="button"
                onClick={() => setActivePage("news")}
              >
                + Шинэ мэдээ нэмэх
              </button>

              <div className="news-table">

                {news.map(item => (
                  <div className="news-row" key={item.id}>

                    <div>
                      <strong>{item.title}</strong>
                      <small>{item.status}</small>
                    </div>

                    <button
                      className="delete-button"
                      onClick={() => deleteNews(item.id)}
                    >
                      Устгах
                    </button>

                  </div>
                ))}

                {news.length === 0 && (
                  <p>Одоогоор мэдээ байхгүй байна.</p>
                )}

              </div>
            </section>
          </>
        )}

        {/* NEWS MANAGER */}
        {activePage === "news" && (
          <NewsManager
            onBack={() => setActivePage("dashboard")}
            onSaved={handleNewsSaved}
          />
        )}

        {activePage === "documents" && (
          <section className="dashboard-section">
            <h2>Баримт бичиг</h2>
            <p>PDF тушаал, шийдвэр, албан бичгийн удирдлага.</p>
            <button onClick={() => setActivePage("dashboard")}>
              ← Буцах
            </button>
          </section>
        )}

        {activePage === "services" && (
          <section className="dashboard-section">
            <h2>Төрийн үйлчилгээ</h2>
            <p>Иргэдэд үзүүлэх төрийн үйлчилгээний мэдээлэл.</p>
            <button onClick={() => setActivePage("dashboard")}>
              ← Буцах
            </button>
          </section>
        )}

        {activePage === "settings" && (
          <section className="dashboard-section">
            <h2>Системийн тохиргоо</h2>
            <p>Монгол болон Казах хэлний тохиргоо.</p>
            <button onClick={() => setActivePage("dashboard")}>
              ← Буцах
            </button>
          </section>
        )}

      </main>
    </div>
  );
}

export default Admin;
