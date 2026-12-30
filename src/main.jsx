import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowRight,
  X,
  Menu,
  Heart,
  Instagram,
  Sparkles,
} from "lucide-react";
import "./styles.css";

// Tutti i contenuti personali sono raccolti qui per poterli sostituire dopo il confronto con mamma.
const profile = { name: "Filo di casa", instagramUrl: null };
const creations = [
  {
    title: "Fiori da portare con sé",
    type: "Accessori",
    color: "cream",
    position: "0%",
    note: "Una borsa, tanti piccoli intrecci. I quadrati all’uncinetto diventano un mosaico di colori delicati.",
    detail:
      "Esempio illustrativo di una borsa a mattonelle granny. La fotografia verrà sostituita con un lavoro reale.",
  },
  {
    title: "Una primavera di filo",
    type: "Per la casa",
    color: "sage",
    position: "50%",
    note: "Margherite e tulipani che sbocciano un punto alla volta. Un piccolo angolo di primavera.",
    detail:
      "Esempio illustrativo di fiori all’uncinetto. La fotografia verrà sostituita con un lavoro reale.",
  },
  {
    title: "Piccole grandi tenerezze",
    type: "Piccoli amici",
    color: "rose",
    position: "100%",
    note: "Morbidi personaggi, dettagli minuscoli e un pizzico di fantasia. Piccole cose da tenere vicine.",
    detail:
      "Esempio illustrativo di personaggi amigurumi. La fotografia verrà sostituita con un lavoro reale.",
  },
];
function Yarn({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="43" cy="41" r="29" stroke="currentColor" strokeWidth="2.5" />
      <path
        d="M17 28c24 0 43 13 52 31M15 38c20-1 35 9 45 27M27 17c-1 19 14 36 41 35M42 12c-15 18-12 39-5 57M61 20C41 23 25 38 18 53M69 37C44 35 30 45 27 64M61 64c4 13 17 25 29 17 8-6-1-13-9-8"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
function Flower({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M50 41C20 15 32-7 48 22c1-32 24-28 11 5 25-23 40-5 12 13 34-2 35 22 3 19 27 21 10 39-11 14 6 33-18 36-20 5-16 29-37 16-17-10-31 12-40-11-9-20-31-9-21-31 9-17-17-30 4-41 17-10" />
        <circle cx="50" cy="51" r="10" />
      </g>
    </svg>
  );
}
function App() {
  const [filter, setFilter] = useState("Tutto");
  const [mobile, setMobile] = useState(false);
  const [instagramOpen, setInstagramOpen] = useState(false);
  const visible = creations.filter(
    (c) => filter === "Tutto" || c.type === filter,
  );
  const nav = [
    ["Le creazioni", "#creazioni"],
    ["La mia storia", "#storia"],
    ["Restiamo vicini", "#vicini"],
  ];
  const instagram = () =>
    profile.instagramUrl
      ? window.open(profile.instagramUrl, "_blank", "noopener,noreferrer")
      : setInstagramOpen(true);
  return (
    <>
      <a className="skip" href="#contenuto">
        Vai al contenuto
      </a>
      <header>
        <a className="brand" href="#inizio" aria-label="Filo di casa, inizio">
          <Yarn />
          <span>
            {profile.name}
            <small>UN PICCOLO MONDO FATTO A MANO</small>
          </span>
        </a>
        <nav aria-label="Navigazione principale">
          {nav.map(([name, url]) => (
            <a href={url} key={url}>
              {name}
            </a>
          ))}
          <button
            className="social-icon"
            aria-label="Informazioni sul profilo Instagram"
            onClick={instagram}
          >
            <Instagram size={20} />
          </button>
        </nav>
        <button
          className="menu-button"
          aria-label={mobile ? "Chiudi menu" : "Apri menu"}
          aria-expanded={mobile}
          onClick={() => setMobile(!mobile)}
        >
          {mobile ? <X /> : <Menu />}
        </button>
        {mobile && (
          <nav className="mobile-nav" aria-label="Navigazione mobile">
            {nav.map(([name, url]) => (
              <a onClick={() => setMobile(false)} href={url} key={url}>
                {name}
              </a>
            ))}
          </nav>
        )}
      </header>
      <main id="contenuto">
        <section className="hero" id="inizio">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="tiny-star">✳</span> FILI, FANTASIA E UN PO’ DI
              ME
            </div>
            <h1>
              Le cose belle
              <br />
              nascono <em>con calma.</em>
            </h1>
            <p>
              Un gomitolo, un’idea e le mani che fanno il resto.
              <br className="desktop-break" /> Benvenuti nel mio piccolo mondo
              di uncinetto
              <br className="desktop-break" /> e cose fatte con il cuore.
            </p>
            <a className="button primary" href="#creazioni">
              Entra nel mio mondo <ArrowDown size={17} />
            </a>
            <div className="hero-footnote">
              <Heart size={15} /> Ogni punto, un pezzetto di me.
            </div>
          </div>
          <div className="hero-art">
            <span className="tape tape-top" />
            <div className="hero-photo">
              <img
                src="/images/atelier.webp"
                alt="Immagine illustrativa: una borsa all’uncinetto con fiori, gomitoli e un uncinetto su lino"
                fetchPriority="high"
              />
              <div className="photo-caption">
                Le mani occupate, il cuore leggero. <span>♡</span>
              </div>
            </div>
            <div className="round-sticker">
              fatto a mano
              <br />
              <Heart size={23} />
              <span>con amore</span>
            </div>
            <Flower className="hero-flower" />
            <span className="handwritten hero-note">
              basta un filo
              <br />
              per cominciare{" "}
              <svg viewBox="0 0 90 48" aria-hidden="true">
                <path d="M5 3c28 30 49 26 72 19m-12-7 15 5-7 13" />
              </svg>
            </span>
          </div>
        </section>
        <div
          className="ribbon"
          aria-label="Uncinetto, fantasia e cose fatte a mano"
        >
          <span>Un punto alla volta</span>
          <span aria-hidden="true">✳</span>
          <span>Il bello delle piccole cose</span>
          <span aria-hidden="true">✳</span>
          <span>Fatto a mano, con il cuore</span>
          <span aria-hidden="true">✳</span>
          <span>Fili che diventano storie</span>
          <span aria-hidden="true">✳</span>
        </div>
        <section className="creations section" id="creazioni">
          <div className="section-heading">
            <div>
              <div className="eyebrow">IL MIO QUADERNO CREATIVO</div>
              <h2>
                Un filo di <em>fantasia.</em>
              </h2>
            </div>
            <p>
              Piccole idee che prendono forma.
              <br />
              Tutte diverse, ognuna con il suo carattere.
            </p>
          </div>
          <div className="filters" aria-label="Filtra le creazioni">
            {["Tutto", "Accessori", "Per la casa", "Piccoli amici"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={filter === f ? "active" : ""}
              >
                {f}
                {f === "Tutto" && <span>03</span>}
              </button>
            ))}
          </div>
          <div className="gallery">
            {visible.map((c, i) => (
              <Dialog.Root key={c.title}>
                <Dialog.Trigger asChild>
                  <button className={`creation ${c.color}`}>
                    <div
                      className="creation-photo"
                      style={{ backgroundPosition: `${c.position} center` }}
                      role="img"
                      aria-label={`Immagine illustrativa: ${c.title}`}
                    >
                      <span className="zoom-circle">
                        <ArrowUpRight size={23} />
                      </span>
                      <span className="image-note">immagine d’esempio</span>
                    </div>
                    <div className="card-body">
                      <span className="card-type">{c.type}</span>
                      <h3>{c.title}</h3>
                      <p>{c.note}</p>
                      <span className="card-link">
                        Guarda da vicino <ArrowUpRight size={17} />
                      </span>
                    </div>
                  </button>
                </Dialog.Trigger>
                <Dialog.Portal>
                  <Dialog.Overlay className="dialog-overlay" />
                  <Dialog.Content className="dialog creation-dialog">
                    <Dialog.Close
                      className="dialog-close"
                      aria-label="Chiudi dettaglio"
                    >
                      <X />
                    </Dialog.Close>
                    <div
                      className="detail-photo"
                      style={{ backgroundPosition: `${c.position} center` }}
                    />
                    <div className="detail-copy">
                      <span className="eyebrow">{c.type}</span>
                      <Dialog.Title>{c.title}</Dialog.Title>
                      <Dialog.Description>{c.note}</Dialog.Description>
                      <p className="demo-description">{c.detail}</p>
                    </div>
                  </Dialog.Content>
                </Dialog.Portal>
              </Dialog.Root>
            ))}
          </div>
          <div className="gallery-caption">
            <Sparkles size={16} />
            <span>
              Questa è una prima bozza: le immagini sono illustrative, in attesa
              delle creazioni di mamma.
            </span>
          </div>
        </section>
        <section className="story section" id="storia">
          <div className="story-art">
            <div className="story-paper">
              <Yarn />
              <span>
                La felicità è<br />
                un’idea che prende
                <br />
                <em>forma tra le mani.</em>
              </span>
              <Flower />
            </div>
            <span className="tape story-tape" />
            <span className="handwritten story-note">
              Il mio posto felice ♡
            </span>
          </div>
          <div className="story-copy">
            <div className="eyebrow">DIETRO OGNI INTRECCIO</div>
            <h2>
              Una mamma.
              <br />
              Tante idee.
              <br />
              <em>Un mondo di fili.</em>
            </h2>
            <p>
              Le mani hanno sempre qualcosa da raccontare. Qui c’è una mamma a
              cui piace creare, sperimentare e dare forma alla fantasia.
            </p>
            <p>
              Ultimamente è l’uncinetto a occupare un posto speciale: un filo
              diventa un intreccio, un colore suggerisce un’idea e, piano piano,
              nasce qualcosa di nuovo.
            </p>
            <span className="handwritten signature">
              Con un po’ di pazienza e tanto cuore.
            </span>
            <div className="story-placeholder">
              Questo spazio aspetta il suo racconto, con le sue parole.
            </div>
          </div>
        </section>
        <section className="contact section" id="vicini">
          <Flower className="contact-flower" />
          <div className="eyebrow">IL FILO CONTINUA</div>
          <h2>
            Restiamo <em>vicini.</em>
          </h2>
          <p>
            Tra un gomitolo e l’altro, c’è sempre una nuova idea.
            <br />
            Uno spazio per condividere piccoli lavori e nuove ispirazioni.
          </p>
          <button className="button primary" onClick={instagram}>
            <Instagram size={18} /> Ci vediamo su Instagram{" "}
            <ArrowUpRight size={17} />
          </button>
          <span className="contact-note">
            Il profilo di mamma verrà aggiunto qui.
          </span>
          <Yarn className="contact-yarn" />
        </section>
      </main>
      <footer>
        <a className="footer-brand" href="#inizio">
          <Yarn />
          {profile.name}
        </a>
        <p>Un piccolo mondo fatto a mano. Con calma, con cura, con cuore.</p>
        <span>BOZZA CREATIVA · 2027</span>
      </footer>
      <Dialog.Root open={instagramOpen} onOpenChange={setInstagramOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay" />
          <Dialog.Content className="dialog info-dialog">
            <Dialog.Close className="dialog-close" aria-label="Chiudi">
              <X />
            </Dialog.Close>
            <Instagram className="info-icon" size={30} />
            <Dialog.Title>Ci ritroveremo qui.</Dialog.Title>
            <Dialog.Description>
              In questa prima prova il profilo Instagram non è ancora collegato.
              Appena avremo il nome del profilo di mamma, questo pulsante aprirà
              direttamente la sua pagina.
            </Dialog.Description>
            <Dialog.Close asChild>
              <button className="button primary">
                Va bene <Heart size={17} />
              </button>
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
