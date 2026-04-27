import { useState } from "react";
import { NavLink, Route, Routes } from "react-router-dom";
import { sendQuote, subscribeNewsletter } from "./api";

const menuItems = [
  { label: "Accueil", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Abonnements", to: "/abonnements" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Avis Clients", to: "/avis-clients" },
  { label: "FAQ", to: "/faq" },
  { label: "Devis", to: "/devis" },
  { label: "Mon Compte", to: "/mon-compte" },
  { label: "Contact", to: "/contact" }
];

const plans = [
  {
    name: "Starter",
    price: "49 EUR / mois",
    desc: "Site vitrine, maintenance de base et support standard"
  },
  {
    name: "Business",
    price: "99 EUR / mois",
    desc: "Site professionnel, SEO avance et support prioritaire"
  },
  {
    name: "Premium",
    price: "199 EUR / mois",
    desc: "Solution complete avec automatisations et intelligence artificielle"
  }
];

export default function App() {
  return (
    <div className="page">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/abonnements" element={<SubscriptionsPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/avis-clients" element={<ReviewsPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/devis" element={<QuotePage />} />
          <Route path="/mon-compte" element={<AccountPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/parametres" element={<SettingsPage />} />
          <Route path="/newsletter" element={<NewsletterPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/blog" element={<BlogPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="header">
      <div className="topbar">
        <div className="brand">
          <div className="logo">DT</div>
          <div>
            <h1>Dynesis Tech</h1>
            <p>Solutions web, IA et abonnement Stripe sur MongoDB</p>
          </div>
        </div>
        <div className="top-actions">
          <NavLink className="cta secondary" to="/mon-compte">
            Connexion
          </NavLink>
          <NavLink className="cta" to="/devis">
            Demander un devis
          </NavLink>
        </div>
      </div>
      <nav aria-label="Menu principal">
        {menuItems.map((item) => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? "active" : "")}>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

function HomePage() {
  return (
    <>
      <section className="hero">
        <p className="pill">Plateforme professionnelle React + Node + MongoDB</p>
        <h2>Creation de solutions digitales qui convertissent et fidelisent</h2>
        <p className="hero-text">
          De la vitrine a la plateforme SaaS, Dynesis Tech vous aide a structurer votre croissance
          avec une architecture moderne, un style premium et un parcours client fluide.
        </p>
        <div className="hero-actions">
          <NavLink className="cta" to="/devis">
            Demander un devis
          </NavLink>
          <NavLink className="cta secondary" to="/services">
            Voir nos services
          </NavLink>
        </div>
        <div className="hero-stats">
          <article><h3>+120</h3><p>projets livres</p></article>
          <article><h3>48h</h3><p>delai de reponse</p></article>
          <article><h3>98%</h3><p>satisfaction client</p></article>
        </div>
        <div className="trust-badges">
          <span>React</span>
          <span>Node.js</span>
          <span>MongoDB</span>
          <span>Stripe Verified</span>
          <span>SEO Ready</span>
        </div>
      </section>
      <section className="section">
        <h2>Pourquoi nous choisir</h2>
        <div className="grid-three">
          <article className="info-card"><h3>Execution rapide</h3><p>Cadrage, design et livraison avec engagement 48h sur les demandes.</p></article>
          <article className="info-card"><h3>Expertise technique</h3><p>React, Node.js, Express, MongoDB, Stripe, IA/ML.</p></article>
          <article className="info-card"><h3>Vision business</h3><p>Objectif conversion, retention et pilotage des KPIs clients.</p></article>
        </div>
      </section>
      <section className="section">
        <h2>Apercu des sections cles</h2>
        <div className="grid-two">
          <article className="info-card"><h3>Portfolio</h3><p>Projets, problematiques et resultats mesurables.</p></article>
          <article className="info-card"><h3>Avis Clients</h3><p>Temoignages verifies et note globale.</p></article>
          <article className="info-card"><h3>Abonnements</h3><p>Starter, Business, Premium avec renouvellement.</p></article>
          <article className="info-card"><h3>FAQ rapide</h3><p>Reponses immediates sur paiement, devis, delais et support.</p></article>
        </div>
      </section>
    </>
  );
}

function ServicesPage() {
  const services = ["IA", "Machine Learning", "Site web", "Application web", "Application mobile", "SaaS", "Consulting"];
  return (
    <section className="section">
      <h2>Services detailles</h2>
      <p className="muted">Chaque service contient description, avantages, stack technique, duree et prix indicatif.</p>
      <div className="cards">
        {services.map((name) => (
          <article className="card" key={name}>
            <h3>{name}</h3>
            <p>Icone/visuel, description claire, avantages metier, technologies utilisees.</p>
            <p className="muted">Duree moyenne: 2 a 8 semaines - Prix sur devis ou forfait.</p>
            <NavLink className="cta" to="/devis">Demander ce service</NavLink>
          </article>
        ))}
      </div>
    </section>
  );
}

function SubscriptionsPage() {
  return (
    <section className="section">
      <h2>Abonnements</h2>
      <div className="cards">
        {plans.map((plan) => (
          <article key={plan.name} className="card">
            <h3>{plan.name}</h3>
            <p className="price">{plan.price}</p>
            <p>{plan.desc}</p>
            <p className="muted">Mensuel/annuel, renouvellement automatique et statut Actif/Expire/En attente.</p>
            <button type="button">Choisir cette offre</button>
          </article>
        ))}
      </div>
    </section>
  );
}

function PortfolioPage() {
  return <PageBlock title="Portfolio" text="Image, client, problematique, solution, technologies, resultats et temoignage par projet." />;
}

function ReviewsPage() {
  return <PageBlock title="Avis Clients" text="Note globale, temoignages detailles, entreprises clientes et CTA vers devis." />;
}

function FaqPage() {
  return <PageBlock title="FAQ" text="Questions classees par categories: abonnements, paiements, devis, delais, support, garanties." />;
}

function QuotePage() {
  const [quoteStatus, setQuoteStatus] = useState("");

  async function onQuoteSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const result = await sendQuote(payload);
      setQuoteStatus(result.message || "Demande envoyee.");
      event.currentTarget.reset();
    } catch (error) {
      setQuoteStatus("Une erreur est survenue, merci de reessayer.");
    }
  }

  return (
    <section className="section">
      <h2>Demande de devis</h2>
      <p className="muted">Accuse reception automatique et reponse sous 48h maximum.</p>
      <form onSubmit={onQuoteSubmit} className="form form-grid">
        <input name="firstName" placeholder="Nom" required />
        <input name="lastName" placeholder="Prenom" required />
        <input name="email" type="email" placeholder="Email" required />
        <input name="phone" placeholder="Telephone" required />
        <input name="company" placeholder="Entreprise" required />
        <input name="industry" placeholder="Secteur d'activite" required />
        <select name="projectType" required defaultValue="">
          <option value="" disabled>Type de projet</option>
          <option>IA</option><option>ML</option><option>Web App</option><option>Mobile App</option>
          <option>Site Web</option><option>SaaS</option><option>Autre</option>
        </select>
        <input name="estimatedBudget" placeholder="Budget estime" required />
        <input name="deliveryTime" placeholder="Delai souhaite" required />
        <input name="fileUpload" placeholder="Lien fichier (Drive)" />
        <textarea name="message" placeholder="Message detaille" required />
        <button type="submit">Envoyer la demande</button>
      </form>
      <p className="status">{quoteStatus}</p>
    </section>
  );
}

function AccountPage() { return <PageBlock title="Mon Compte" text="Connexion, inscription, mot de passe oublie, verification email et securite de compte." />; }
function DashboardPage() {
  return (
    <section className="dashboard">
      <aside className="dashboard-sidebar">
        <h3>Espace Client</h3>
        <a href="#">Vue d'ensemble</a>
        <a href="#">Abonnements</a>
        <a href="#">Paiements</a>
        <a href="#">Devis</a>
        <a href="#">Factures</a>
        <a href="#">Support</a>
      </aside>
      <div className="dashboard-content">
        <div className="grid-three">
          <article className="kpi-card">
            <p>Statut abonnement</p>
            <h3>Actif - Premium</h3>
            <small>Expire le 30/05/2026</small>
          </article>
          <article className="kpi-card">
            <p>Historique paiements</p>
            <h3>12 transactions</h3>
            <small>Dernier paiement: 199 EUR</small>
          </article>
          <article className="kpi-card">
            <p>Demandes de devis</p>
            <h3>4 en cours</h3>
            <small>Suivi en temps reel</small>
          </article>
        </div>
        <div className="section">
          <h2>Notifications premium</h2>
          <p>Nouvelle facture disponible, mise a jour de votre espace client et priorisation support active.</p>
        </div>
      </div>
    </section>
  );
}
function ContactPage() { return <PageBlock title="Contact" text="Formulaire, email, telephone cliquable, WhatsApp, adresse, Google Maps, horaires et reseaux sociaux." />; }
function SettingsPage() { return <PageBlock title="Parametres" text="Profil, mot de passe, confidentialite, preferences email, suppression compte et securite." />; }

function NewsletterPage() {
  const [newsletterStatus, setNewsletterStatus] = useState("");
  async function onNewsletterSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      const result = await subscribeNewsletter(String(form.get("email") || ""));
      setNewsletterStatus(result.message || "Inscription enregistree.");
      event.currentTarget.reset();
    } catch (error) {
      setNewsletterStatus("Impossible de vous inscrire pour le moment.");
    }
  }
  return (
    <section className="section">
      <h2>Newsletter</h2>
      <p className="muted">Avantages, dernieres campagnes, articles recents et inscriptions ciblees.</p>
      <form onSubmit={onNewsletterSubmit} className="newsletter">
        <input name="email" type="email" required placeholder="Votre email" />
        <button type="submit">S'inscrire</button>
      </form>
      <p className="status">{newsletterStatus}</p>
    </section>
  );
}

function AdminPage() {
  const modules = [
    "Utilisateurs", "Abonnements", "Paiements", "Devis", "Portfolio", "Avis Clients", "FAQ",
    "Newsletter", "Statistiques", "Contenu du site", "SEO", "Parametres globaux", "CRM interne"
  ];
  return (
    <section className="section">
      <h2>Back Office Admin</h2>
      <div className="grid-three">
        {modules.map((item) => (
          <article key={item} className="info-card"><h3>{item}</h3><p>Gestion complete via interface administrateur.</p></article>
        ))}
      </div>
    </section>
  );
}

function SupportPage() { return <PageBlock title="Espace Support" text="Chat en direct, centre d'aide, ticket support et suivi client." />; }
function BlogPage() { return <PageBlock title="Blog et Ressources" text="Articles experts, ressources gratuites, guides et contenus SEO." />; }

function PageBlock({ title, text }) {
  return (
    <section className="section">
      <h2>{title}</h2>
      <p>{text}</p>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div><h3>Dynesis Tech</h3><p>Creation de solutions digitales professionnelles.</p></div>
        <div><h3>Menu rapide</h3><p>Services - Abonnements - Devis - Contact - Blog</p></div>
        <div><h3>Contact</h3><p>contact.dynesis@gmail.com - +33 1 23 45 67 89</p></div>
        <div><h3>Legal</h3><p>Mentions legales - Politique de confidentialite - CGV - Cookies</p></div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} Dynesis Tech - Tous droits reserves</p>
    </footer>
  );
}
