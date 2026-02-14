import { motion } from "framer-motion";
<<<<<<< HEAD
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
=======
import { Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

import SingleDay from "../Funciones/SingleDay";
//import ChristmasCountdown from "../Funciones/ChristmasCountdown";
import MarchCountdown from "../Funciones/MarchCountdown";

import "../App.css";
import "../styles/blobButton.css";
import "../styles/bottonfindeano.css";
import "../styles/gamepadButton.css";



export default function Home() {

  const navigate = useNavigate();

  return (
    <div className="page">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="card"
      >
        {/* HEADER */}
        <header className="header">
          <h1 className="title">
            <Heart className="heart" size={32} />
            <Heart className="heart" size={32} />
            <Heart className="heart" size={32} />
            <Heart className="heart" size={32} />
            <Heart className="heart" size={32} />
            Para el amor de mi vida
            <Heart className="heart" size={32} />
            <Heart className="heart" size={32} />
            <Heart className="heart" size={32} />
            <Heart className="heart" size={32} />
            <Heart className="heart" size={32} />
          </h1>
        </header>

        {/* CONTENIDO */}
        <SingleDay />

        <MarchCountdown onReady={() => console.log("Llegó el 14 de febrero")} />


        {/* BOTÓN BLOB CON NIEVE */}
        <div className="buttons">
          <button
            className="blob-btn"
            onClick={() => navigate("/sorpresa")}
          >
            Ver día 24 Dic 2025

            {/* BLOB */}
            <span className="blob-btn__inner">
              <span className="blob-btn__blobs">
                <span className="blob-btn__blob"></span>
                <span className="blob-btn__blob"></span>
                <span className="blob-btn__blob"></span>
                <span className="blob-btn__blob"></span>
              </span>
            </span>

            {/* ❄️ NIEVE DENTRO DEL BOTÓN */}
            <span className="blob-btn__snow">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>

          {/*Botton Fin de año*/}
          <button
            className="firework-btn"
            onClick={() => navigate("/fin-de-ano")}>
            Ver día 31 Dic 2025

            {/* 🎆 FUEGOS ARTIFICIALES */}
            <span className="firework">
              <span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span>
            </span>
          </button>

          {/*Boton Juegos */}

          <button
            className="gamepad-btn"
            onClick={() => navigate("/games")}
          >
            {/* LADO IZQUIERDO */}
            <div className="gamepad-side left">
              <span className="stick"></span>
            </div>

            {/* CENTRO */}
            <div className="gamepad-center">
              <span className="start">START</span>
            </div>

            {/* LADO DERECHO */}
            <div className="gamepad-side right">
              <span className="btn a"></span>
              <span className="btn b"></span>
              <span className="btn x"></span>
              <span className="btn y"></span>
            </div>
          </button>



          {/* SVG GOOEY */}
          <svg xmlns="http://www.w3.org/2000/svg" version="1.1">
            <defs>
              <filter id="goo">
                <feGaussianBlur
                  in="SourceGraphic"
                  result="blur"
                  stdDeviation="10"
                />
                <feColorMatrix
                  in="blur"
                  mode="matrix"
                  values="
                    1 0 0 0 0
                    0 1 0 0 0
                    0 0 1 0 0
                    0 0 0 21 -7
                  "
                />
                <feBlend in="SourceGraphic" />
              </filter>
            </defs>
          </svg>
        </div>

        {/* FOOTER */}
        <footer className="footer">
          Hecho con amor infinito para ti ✨
        </footer>
      </motion.div>
>>>>>>> origin/main
    </div>
  );
}
