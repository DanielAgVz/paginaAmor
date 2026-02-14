import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "../App.css";
import juanchitoImg from "../../public/Juanchito_Inicio.png";

export default function Home() {
  const navigate = useNavigate();

  const buttons = [
    { text: "Ver día 24 Dic 2025", bg: "#fde2e4", action: () => navigate("/sorpresa") },
    { text: "Ver día 31 Dic 2025", bg: "#ede9fe", action: () => navigate("/fin-de-ano") },
    { text: "Juegos", bg: "#d1fae5", action: () => navigate("/games") },
    { text: "San Valentín", bg: "#ffc0cb", action: () => navigate("/san-valentin") },
  ]


  // Fecha actual para el calendario
  const date = new Date();
  const day = date.getDate();
  const month = date.toLocaleString("es-CO", { month: "short" });

  return (
    <div className="home-container">

      {/* ENCABEZADO */}
      <div className="home-header">
        <div className="header-calendar">
          <div className="calendar-box">
            <div className="calendar-day">{day}</div>
          </div>
          <div className="calendar-box">
            <div className="calendar-month">{month.toUpperCase()}</div>
          </div>
        </div>
      </div>


      {/* HERO: título + imagen */}
      <div className="home-hero">
        <div className="home-left">
          <h1 className="home-title">Pagina para mi amor</h1>
          <p className="home-desc">
            Esta página está hecha solo y pensada para ti mi vida hermosa
          </p>
        </div>
        <div className="home-right">
          <img src={juanchitoImg} alt="Juanchito" className="home-image" />
        </div>
      </div>

      {/* BOTONES */}
      <div className="home-buttons">
        {buttons.map((btn, i) => (
          <motion.button
            key={i}
            style={{ backgroundColor: btn.bg }}
            className="home-btn"
            onClick={btn.action}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
          >
            {btn.text}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

