import { useState, useEffect, useRef } from "react";
import {
  Heart, Sparkles, Music2, CalendarDays, MapPin,
  Clock, Camera, Gift, ChevronDown, Stars
} from "lucide-react";
import "./App.css";

const phone = "5215549387621";


const weddingDate = new Date(2027, 1, 14, 15, 0);
const confirmDate = new Date(2026, 0, 12);
const cancelDate = new Date(2027, 0, 10, 23, 59, 59);



function FallingHearts() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const createHearts = () => {
      const newHeart = {
        id: Date.now() + Math.random(),
        left: Math.random() * 100,
        size: Math.random() * 16 + 12,
        duration: Math.random() * 7 + 8,
        delay: Math.random() * 2,
        color: Math.random() > 0.5 ? "red" : "gold",
        drift: Math.random() * 120 - 60,
      };

      setHearts((previous) => [...previous.slice(-24), newHeart]);
    };

    const interval = setInterval(createHearts, 650);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="falling-hearts" aria-hidden="true">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className={`falling-heart ${heart.color}`}
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
            "--drift": `${heart.drift}px`,
          }}
        >
          ♥
        </span>
      ))}
    </div>
  );
}


function App() {
  const [opened, setOpened] = useState(false);
  const [now, setNow] = useState(new Date());
  const [playing, setPlaying] = useState(false);

const [muted, setMuted] = useState(false);

const audioRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(interval);
  }, []);

  const confirmationEnabled = now >= confirmDate && now <= weddingDate;
  const cancellationEnabled = now <= cancelDate;

  const whatsapp = (type) => {
    const message = type === "confirm"
      ? "¡Hola! Confirmo con mucho gusto mi asistencia a la boda de George Alejandro y Nancy Karina, el 14 de febrero de 2027. ❤️"
      : "¡Hola! Lamento informar que no podré asistir a la boda de George Alejandro y Nancy Karina, el 14 de febrero de 2027.";

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const photos = [
    "/foto%201.jpeg",
    "/foto%202.jpeg",
    "/foto%203.jpeg"
  ];
const openInvitation = async () => {
  setOpened(true);
  setPlaying(true);

  try {
    if (audioRef.current) {
      audioRef.current.volume = 0.45;
      await audioRef.current.play();
    }
  } catch (error) {
    setPlaying(false);
    console.log("No fue posible iniciar el audio:", error);
  }
};
  return (
    
    <main>
      {!opened ? (
        <section className="envelope-screen">
          <div className="stars-layer">
            {Array.from({ length: 45 }).map((_, i) => (
              <span
                key={i}
                className="star"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 4}s`
                }}
              >
                ✦
              </span>
            ))}
          </div>

          <div className="envelope-content">
            <span className="small-label">UNA CELEBRACIÓN DEL AMOR</span>

            <div className="envelope">
              <div className="envelope-flap"></div>
              <div className="envelope-letter">
                <span className="letter-title">Con amor</span>
                <span className="letter-names">G & N</span>
                <span className="letter-date">14 · 02 · 2027</span>
              </div>

              <div className="wax-seal">
                <Heart size={25} fill="currentColor" />
              </div>
            </div>

            <p className="invitation-text">
              Hay momentos que merecen ser compartidos
              con personas especiales.
            </p>

            <h1>Estás invitado a nuestra boda</h1>

            <button
  className="open-button"
  onClick={openInvitation}
>
  ABRIR INVITACIÓN <Sparkles size={16} />
</button>

            <span className="bottom-caption">
              UNA HISTORIA DE AMOR · UN DÍA PARA RECORDAR
            </span>
          </div>
        </section>
      ) : (
        <div className="invitation-page">
           <FallingHearts />
          <header className="hero">
            <div className="hero-overlay"></div>

            <div className="hero-content">
              <span className="eyebrow">NOS CASAMOS</span>

              <h1 className="script hero-names">
                George Alejandro
                <span>&</span>
                Nancy Karina
              </h1>

              <div className="gold-line"></div>

              <p className="hero-date">
                14 DE FEBRERO DE 2027
              </p>

              <p className="hero-message">
                Con el corazón lleno de felicidad,
                queremos compartir contigo el comienzo
                de nuestra eternidad.
              </p>

              <ChevronDown className="down-icon" />
            </div>
          </header>

          <section className="quote-section">
            <span className="section-symbol">❧</span>

            <p className="quote">
              «La felicidad no está en encontrar a alguien
              perfecto, sino en aprender a amar a alguien
              imperfecto de manera perfecta».
            </p>

            <span className="quote-author">— UNA REFLEXIÓN SOBRE EL AMOR</span>

            <Heart className="quote-heart" size={18} />
          </section>

          <section className="couple-section">
            <span className="eyebrow dark">NUESTRA HISTORIA</span>
            <h2 className="script section-title">
              Un amor para siempre
            </h2>

            <div className="gallery">
              {photos.map((photo, index) => (
                <div className={`photo photo-${index + 1}`} key={photo}>
                  <img src={photo} alt={`Fotografía de los novios ${index + 1}`} />
                  <span className="photo-number">0{index + 1}</span>
                </div>
              ))}
            </div>

            <p className="couple-message">
              Dos caminos que se encontraron,
              dos corazones que eligieron caminar juntos
              y una vida entera por compartir.
            </p>
          </section>

         
<section className="event-section">
  <div className="event-decoration">✦</div>

  <span className="eyebrow">EL GRAN DÍA</span>

  <h2 className="script section-title">
    Celebremos juntos
  </h2>

  <div className="date-card">
    <span>DOMINGO</span>
    <strong>14</strong>
    <span>FEBRERO · 2027</span>
  </div>

  <div className="event-details">

    <div className="detail">
      <CalendarDays />
      <h3>Fecha</h3>
      <p>14 de febrero de 2027</p>
    </div>

    <div className="detail">
      <Clock />
      <h3>Hora</h3>
      <p>5:00 de la tarde</p>
    </div>

    <div className="detail">
      <MapPin />
      <h3>Lugar</h3>
      <p>Jardín Krystal</p>
    </div>

  </div>

  <a
    href="https://www.google.com/maps/dir//Jard%C3%ADn+de+Eventos+Krystal,+C.+2+23,+Ejidal,+55700+San+Francisco+Coacalco,+M%C3%A9x./@20.2289455,-98.5611149,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x85d1f5d18b474b33:0x3f556727b364de30!2m2!1d-99.113294!2d19.628148?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D"
    target="_blank"
    rel="noopener noreferrer"
    className="location-button"
  >
    <MapPin size={18} />
    CÓMO LLEGAR
  </a>

  <p className="event-note">
    Será un honor contar con tu presencia
    en uno de los días más importantes de nuestras vidas.
  </p>
</section>




<section className="mass-section">
  <span className="eyebrow dark">CEREMONIA RELIGIOSA</span>

  <h2 className="script section-title">
    Acompáñanos a la misa
  </h2>

  <p className="mass-message">
    Para quienes gusten acompañarnos a la misa religiosa
    que se llevará a cabo en Toluca, con mucho gusto
    les compartiremos la ubicación.
  </p>

  <a
    href="https://wa.me/5215549387621?text=Hola,%20me%20gustar%C3%ADa%20acompa%C3%B1arlos%20a%20la%20misa%20religiosa.%20%C2%BFPodr%C3%ADan%20compartirme%20la%20ubicaci%C3%B3n%3F"
    target="_blank"
    rel="noopener noreferrer"
    className="mass-button"
  >
    <MapPin size={18} />
    SOLICITAR UBICACIÓN
  </a>
</section>



          <section className="dress-section">
            <span className="eyebrow dark">DRESS CODE</span>
            <h2 className="script section-title">Una noche elegante</h2>

            <div className="dress-icon">♛</div>

            <h3>NEGRO</h3>
            <p>
              Nuestro código de vestimenta es negro para todos
              nuestros invitados.
            </p>

            <div className="dress-divider"></div>

            <p className="dress-special">
              Para las damas y niñas: vestido formal largo Negro.
            </p>
            <p className="dress-special">
              Para los caballeros y niños: traje formal negro camisa negra y moño o corbata blanca.
            </p>

            <div className="dress-colors">
              <span className="black"></span>
              
            </div>
          </section>

          
<section className="godparents-section">

  <span className="eyebrow">
    CON EL AMOR DE NUESTRA FAMILIA
  </span>

  <div className="godparents-photo">
    <img
      src="/foto%204.jpeg"
      alt="Nuestros hijos, nuestros padrinos"
    />
  </div>

  <h2 className="script section-title">
    Nuestros padrinos
  </h2>

  <p className="godparents">
    Nuestros hijos
  </p>

  <span className="small-caption">
    EL AMOR QUE NOS UNE ES EL REGALO MÁS GRANDE
  </span>

</section>


          <section className="gifts-section">
  <span className="eyebrow">UN DETALLE DE AMOR</span>

  <div className="gift-envelope">
    <Gift size={38} strokeWidth={1} />
    <span className="gift-heart">♥</span>
  </div>

  <h2 className="script section-title">
    Lluvia de sobres
  </h2>

  <p className="gift-message">
    El mejor regalo para nosotros es compartir
    contigo este día tan especial.
  </p>

  <p className="gift-message">
    Si deseas hacernos un presente,
    tendremos una lluvia de sobres.
  </p>

  <span className="gift-thanks">
    Tu cariño y buenos deseos son nuestro mayor tesoro.
  </span>
</section>

          <section className="rsvp-section">
            <span className="eyebrow">NOS ENCANTARÍA CONTAR CONTIGO</span>

            <h2 className="script section-title">
              ¿Nos acompañas?
            </h2>

            <p className="rsvp-description">
              Tu presencia hará aún más especial este día.
              Te agradeceremos confirmar tu asistencia
              mediante nuestro WhatsApp.
            </p>

            <div className="deadline">
              <CalendarDays size={19} />
              <div>
                <strong>Confirmaciones</strong>
                <p>hasta el 8 de enero de 2027</p>
              </div>
            </div>

            <button
              className="rsvp-button confirm"
              disabled={!confirmationEnabled}
              onClick={() => whatsapp("confirm")}
            >
              <Heart size={17} />
              CONFIRMAR ASISTENCIA
            </button>

            {!confirmationEnabled && (
              <p className="disabled-note">
                La confirmación estará disponible hasta del 8 de enero de 2027.
              </p>
            )}

            <div className="cancel-box">
              <p>¿Tus planes han cambiado?</p>

              <button
                className="rsvp-button cancel"
                disabled={!cancellationEnabled}
                onClick={() => whatsapp("cancel")}
              >
                CANCELAR ASISTENCIA
              </button>

              <span>
                Fecha límite: 10 de enero de 2027
              </span>
            </div>
          </section>

          <footer className="footer">
            <span className="footer-flower">❀</span>

            <p>EL COMIENZO DE NUESTRA ETERNIDAD</p>

            <h2 className="script footer-names">
              George & Nancy
            </h2>

            <span className="footer-date">14 · 02 · 2027</span>

            <Heart size={19} fill="currentColor" />

            <p className="footer-thanks">
              Gracias por ser parte de nuestra historia.
            </p>
          </footer>

<section className="business-section">
  <div className="business-decoration">✦</div>

  <span className="business-eyebrow">
    ¿TE GUSTÓ ESTA INVITACIÓN?
  </span>

  <h2 className="script business-title">
    Tu historia también merece ser especial
  </h2>

  <p>
    Diseñamos invitaciones digitales únicas,
    elegantes y personalizadas para celebrar
    los momentos más importantes de tu vida.
  </p>

  <div className="business-line"></div>

  <span className="business-caption">
    CREA UNA EXPERIENCIA INOLVIDABLE PARA TUS INVITADOS
  </span>

  <a
    href="https://wa.me/527714185281?text=Hola,%20me%20interesa%20una%20invitaci%C3%B3n%20digital%20personalizada."
    target="_blank"
    rel="noopener noreferrer"
    className="business-button"
  >
    SOLICITAR MI INVITACIÓN
  </a>

  <span className="business-phone">
    WhatsApp · 771 418 5281
  </span>

  <span className="business-signature">
    Diseños hechos con amor  ♡♡
  </span>
</section>

        </div>
      )}

      {/* Reproductor discreto de Spotify */}
    <audio
  ref={audioRef}
  src="/musica/nuestra-cancion.mp3"
  loop
  preload="auto"
/>
+
    </main>
  );
}

export default App;
