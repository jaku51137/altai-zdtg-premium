
import { useEffect, useState } from "react";
import "./NewsManager.css";

function NewsManager({ onBack, onSaved }) {
  const [title, setTitle] = useState("");
  const [titleKz, setTitleKz] = useState("");
  const [content, setContent] = useState("");
  const [contentKz, setContentKz] = useState("");
  const [category, setCategory] = useState("Мэдээ");
  const [image, setImage] = useState("");
  const [message, setMessage] = useState("");
  const [newsList, setNewsList] = useState([]);
  const [status, setStatus] = useState("Ноорог");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadNews();
  }, []);

  function loadNews() {
    try {
      const saved = JSON.parse(
        localStorage.getItem("altaiNews") || "[]"
      );

      setNewsList(saved);
    } catch {
      setNewsList([]);
    }
  }

  function handleImage(e) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Зөвхөн зураг сонгоно уу.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage("Зургийн хэмжээ 2MB-аас бага байх ёстой.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result);
    };

    reader.readAsDataURL(file);
  }

  function resetForm() {
    setTitle("");
    setTitleKz("");
    setContent("");
    setContentKz("");
    setCategory("Мэдээ");
    setImage("");
    setStatus("Ноорог");
    setEditingId(null);
    setMessage("");

    const input = document.getElementById("news-image");
    if (input) input.value = "";
  }

  function saveNews(e) {
    e.preventDefault();

    const selectedStatus =
      e.nativeEvent.submitter?.value || status;

    const oldNews = JSON.parse(
      localStorage.getItem("altaiNews") || "[]"
    );

    let updated;

    if (editingId !== null) {
      updated = oldNews.map(item =>
        item.id === editingId
          ? {
              ...item,
              title: title.trim(),
              titleKz: titleKz.trim(),
              content: content.trim(),
              contentKz: contentKz.trim(),
              category,
              image,
              status: selectedStatus,
              updatedDate: new Date().toLocaleDateString()
            }
          : item
      );

      setMessage("Мэдээ амжилттай шинэчлэгдлээ!");
    } else {
      const news = {
        id: Date.now(),
        title: title.trim(),
        titleKz: titleKz.trim(),
        content: content.trim(),
        contentKz: contentKz.trim(),
        category,
        image,
        status: selectedStatus,
        date: new Date().toLocaleDateString()
      };

      updated = [...oldNews, news];

      setMessage(
        selectedStatus === "Нийтэлсэн"
          ? "Мэдээ амжилттай нийтлэгдлээ!"
          : "Ноорог амжилттай хадгалагдлаа!"
      );
    }

    try {
      localStorage.setItem(
        "altaiNews",
        JSON.stringify(updated)
      );
      window.dispatchEvent(
  new Event("altaiNewsUpdated")
);

      setNewsList(updated);
      onSaved?.();

      resetForm();
    } catch (error) {
      console.error(error);
      setMessage("Хадгалахад алдаа гарлаа. Зургийн хэмжээг шалгана уу.");
    }
  }

  function editNews(item) {
    setEditingId(item.id);
    setTitle(item.title || "");
    setTitleKz(item.titleKz || "");
    setContent(item.content || "");
    setContentKz(item.contentKz || "");
    setCategory(item.category || "Мэдээ");
    setImage(item.image || "");
    setStatus(item.status || "Ноорог");
    setMessage("Мэдээг засах горимд орууллаа.");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  function changeStatus(id, newStatus) {
    const updated = newsList.map(item =>
      item.id === id
        ? { ...item, status: newStatus }
        : item
    );

    localStorage.setItem(
      "altaiNews",
      JSON.stringify(updated)
    );

    setNewsList(updated);
    onSaved?.();
  }

  function deleteNews(id) {
    if (!window.confirm("Энэ мэдээг устгах уу?")) return;

    const updated = newsList.filter(
      item => item.id !== id
    );

    localStorage.setItem(
      "altaiNews",
      JSON.stringify(updated)
    );

    setNewsList(updated);
    onSaved?.();
    setMessage("Мэдээ устгагдлаа.");
  }

  return (
    <div className="news-manager">

      <div className="news-manager-header">

        <button
          type="button"
          className="news-back"
          onClick={onBack}
        >
          ← Хяналтын самбар
        </button>

        <h1>Мэдээ удирдах</h1>

        <p>
          Алтай сумын мэдээ, мэдээлэл нийтлэх систем
        </p>

      </div>

      <form
        className="news-editor"
        onSubmit={saveNews}
      >

        <h2>
          01 — Ерөнхий мэдээлэл
        </h2>

        <label>Мэдээний ангилал</label>

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          <option>Мэдээ</option>
          <option>Зар мэдээ</option>
          <option>Үйл ажиллагаа</option>
          <option>Албан мэдээлэл</option>
        </select>

        <div className="news-language-heading">
          <span>02 — Мэдээний агуулга</span>
          <small>
            Монгол болон Казах хэлээр бөглөнө үү
          </small>
        </div>

        <div className="news-language-card">

          <h3>🇲🇳 Монгол хэл</h3>

          <label>Мэдээний гарчиг</label>

          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Мэдээний гарчиг..."
            required
          />

          <label>Мэдээний дэлгэрэнгүй</label>

          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="Мэдээний дэлгэрэнгүй мэдээлэл..."
            required
          />

        </div>

        <div className="news-language-card">

          <h3>🇰🇿 Қазақша</h3>

          <label>Жаңалық тақырыбы</label>

          <input
            value={titleKz}
            onChange={e => setTitleKz(e.target.value)}
            placeholder="Жаңалық тақырыбы..."
            required
          />

          <label>Толық ақпарат</label>

          <textarea
            value={contentKz}
            onChange={e => setContentKz(e.target.value)}
            placeholder="Жаңалық туралы толық ақпарат..."
            required
          />

        </div>

        <div className="news-language-heading">
          <span>03 — Зураг оруулах</span>
        </div>

        <label>Мэдээний зураг</label>

        <input
          id="news-image"
          type="file"
          accept="image/*"
          onChange={handleImage}
        />

        {image && (
          <div className="news-image-box">

            <img
              src={image}
              alt="Мэдээний зураг"
              className="news-preview"
            />

            <button
              type="button"
              onClick={() => {
                setImage("");

                const input = document.getElementById(
                  "news-image"
                );

                if (input) input.value = "";
              }}
            >
              Зураг устгах
            </button>

          </div>
        )}

        <div className="news-language-heading">
          <span>04 — Нийтлэх тохиргоо</span>
        </div>

        <label>Мэдээний төлөв</label>

        <select
          value={status}
          onChange={e => setStatus(e.target.value)}
        >
          <option value="Ноорог">Ноорог</option>
          <option value="Нийтэлсэн">Нийтэлсэн</option>
        </select>

        <div className="news-actions">

          <button
            type="submit"
            className="news-save"
            value="Ноорог"
          >
            {editingId ? "Өөрчлөлт хадгалах" : "Ноорог хадгалах"}
          </button>

          <button
            type="submit"
            className="news-publish"
            value="Нийтэлсэн"
          >
            Нийтлэх →
          </button>

          {editingId !== null && (
            <button
              type="button"
              onClick={resetForm}
            >
              Болих
            </button>
          )}

        </div>

        {message && (
          <p className="news-success">
            {message}
          </p>
        )}

      </form>

      <section className="news-list-section">

        <h2>Хадгалсан мэдээнүүд</h2>

        {newsList.map(item => (

          <div
            className="news-list-item"
            key={item.id}
          >

            <div>

              <strong>{item.title}</strong>

              <p>{item.titleKz}</p>

              <small>
                {item.status} · {item.date}
              </small>

            </div>

            <div className="news-item-actions">

              <button
                type="button"
                onClick={() => editNews(item)}
              >
                Засах
              </button>

              <button
                type="button"
                onClick={() =>
                  changeStatus(
                    item.id,
                    item.status === "Нийтэлсэн"
                      ? "Ноорог"
                      : "Нийтэлсэн"
                  )
                }
              >
                {item.status === "Нийтэлсэн"
                  ? "Ноорог болгох"
                  : "Нийтлэх"}
              </button>

              <button
                type="button"
                className="news-delete"
                onClick={() => deleteNews(item.id)}
              >
                Устгах
              </button>

            </div>

          </div>

        ))}

        {newsList.length === 0 && (
          <p>Одоогоор хадгалсан мэдээ алга.</p>
        )}

      </section>

    </div>
  );
}

export default NewsManager;
