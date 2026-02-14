import React, { useState } from "react";
import "../styles/san-valentinStyle.css";

// Imágenes que están en public
const initialImages = ["/carta.png", "/carta.png", "/carta.png"];
const openedImages = ["/carta_abierta1.png", "/carta_abierta2.png", "/carta_abierta3.png"];

// Textos para cada carta
const cartaText = [
  "Me enamoré de ti antes de besarte, antes de entregarme a ti; por todas esas bonitas emociones que me causas solo tú 🌹",
  "Si hago cosas no es para que me quieras, es para que sepas que te quiero 💖",
  "Querer a alguien sin verlo físicamente todos los días es una prueba de que el amor no está en los ojos, ni el corazón, sino en el alma ✨. mi vida cierras y sigues bajando",
];

export default function SanValentin() {
  const [openedIndexes, setOpenedIndexes] = useState<boolean[]>(
    new Array(initialImages.length).fill(false)
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [modalText, setModalText] = useState("");

  const handleClick = (index: number) => {
    if (!openedIndexes[index]) {
      // Abre la carta si no estaba abierta
      const newOpened = [...openedIndexes];
      newOpened[index] = true;
      setOpenedIndexes(newOpened);
    } else {
      // Si ya estaba abierta, muestra modal con texto correspondiente
      setModalText(cartaText[index]);
      setModalOpen(true);
    }
  };

  const closeModal = () => setModalOpen(false);

  // Verificar si todas las cartas están abiertas
  const allOpened = openedIndexes.every(open => open);

  return (
    <div className="san-valentin-container">
      <header className="san-valentin-header">
        <h1>Escoge Amor</h1>
      </header>

      <main className="san-valentin-main">
        {initialImages.map((src, i) => (
          <div key={i} className="carta-wrapper" onClick={() => handleClick(i)}>
            <img
              src={openedIndexes[i] ? openedImages[i] : src}
              alt={`Carta ${i + 1}`}
              className="carta-img"
            />
          </div>
        ))}

        {/* Texto que aparece cuando todas las cartas están abiertas */}
        {allOpened && (
          <div className="all-opened-text">
            <h2>¡Te amo! ❤️</h2>
            <h3>Estas frases son lo que te quiero decir en estos momentos y mañana tendras una carta nueva amor</h3>
          </div>
        )}
      </main>

      {/* MODAL */}
      {modalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <p>{modalText}</p>
            <button onClick={closeModal}>Cerrar</button>
          </div>
        </div>
      )}
    </div>
  );
}
