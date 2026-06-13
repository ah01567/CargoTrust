import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  Package,
  Phone,
  RefreshCw,
  Search,
  Send,
  Shield,
  TrendingUp,
  Truck,
  Users,
  Zap,
} from "lucide-react";
import { AnimatePresence, MotionConfig, motion, useInView, useReducedMotion } from "framer-motion";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import heroMap from "@/Img/exact_landing_page_map_crop.png";

const nav = [
  { label: "Trouver une agence", href: "#find" },
  { label: "Suivi colis", href: "#tracking" },
  { label: "Pour les agences", href: "#agencies" },
  { label: "Contact", href: "#contact" },
];

const highlights = [
  {
    icon: Search,
    title: "Réseau d'agences vérifiées",
    text: "Trouvez une agence de confiance en quelques secondes. Profils complets, badges de vérification, score de confiance et carte interactive.",
    tags: ["Maroc", "France", "Espagne", "Belgique"],
    className: "bg-blue-50/80",
    iconClassName: "text-slate-900",
  },
  {
    icon: Package,
    title: "Tracking colis en temps réel",
    text: "Un QR code unique par colis, une timeline claire accessible sans connexion. Du dépôt à la livraison, vos clients savent tout.",
    tags: ["QR Code", "Timeline", "Statut live"],
    className: "bg-orange-50/60",
    iconClassName: "text-primary",
  },
  {
    icon: Users,
    title: "Collaboration B2B entre agences",
    text: "CargoShare Network permet de partager les capacités disponibles, de trouver des partenaires fiables et de mutualiser les trajets.",
    tags: ["CargoShare", "B2B", "Mutualisation"],
    className: "bg-emerald-50/80 shadow-xl shadow-emerald-950/10",
    iconClassName: "text-emerald-600",
  },
];

const features = [
  {
    icon: Package,
    title: "Gestion des colis",
    text: "Créez, modifiez et suivez chaque colis avec un QR code unique généré automatiquement.",
  },
  {
    icon: Users,
    title: "Gestion des clients",
    text: "CRM intégré pour gérer vos clients, leur historique et leurs préférences de livraison.",
  },
  {
    icon: Shield,
    title: "Documents sécurisés",
    text: "Coffre digital pour stocker photos, preuves de livraison et documents douaniers.",
  },
  {
    icon: BarChart3,
    title: "Analytics temps réel",
    text: "Statistiques en temps réel : revenus, performance des employés, taux de livraison.",
  },
  {
    icon: Zap,
    title: "Notifications auto",
    text: "SMS et e-mails envoyés automatiquement à chaque changement de statut du colis.",
  },
  {
    icon: TrendingUp,
    title: "CargoShare Network",
    text: "Collaborez avec d'autres agences, partagez les capacités et maximisez vos trajets.",
  },
];

const process = [
  {
    icon: Building2,
    title: "Demandez une démo",
    text: "Remplissez le formulaire. Notre équipe vous contacte dans la journée.",
  },
  {
    icon: Package,
    title: "Créez votre profil",
    text: "Configurez vos destinations, vos services et vos tarifs en quelques clics.",
  },
  {
    icon: Users,
    title: "Invitez votre équipe",
    text: "Ajoutez vos employés avec les rôles appropriés : manager, réception, chauffeur.",
  },
  {
    icon: TrendingUp,
    title: "Gérez et développez",
    text: "Trackez vos colis, collaborez avec d'autres agences et analysez vos performances.",
  },
];

const heroItem = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function Landing() {
  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-white text-[#102248]">
      <LandingNav />

      <main>
        <section className="relative min-h-[680px] overflow-hidden border-b border-slate-100 bg-[#f8fbff]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.16)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.16)_1px,transparent_1px)] bg-[size:68px_68px]" />
          <div className="absolute inset-y-0 right-0 hidden w-[52%] overflow-hidden lg:block">
            <motion.img
              src={heroMap}
              alt="Carte des connexions CargoTrust entre le Maroc et l'Europe"
              className="h-full w-full object-cover object-center"
              initial={{ scale: 1.04, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#f8fbff] via-[#f8fbff]/10 to-transparent" />
          </div>

          <div className="relative grid grid-cols-1 px-6 pb-8 pt-9 lg:grid-cols-[52%_48%] lg:px-12 lg:pt-10 xl:px-16">
            <motion.div
              className="max-w-[540px]"
              initial="hidden"
              animate="visible"
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
            >
              <motion.div variants={heroItem} className="mb-8 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50/70 px-4 py-2 text-xs font-bold text-primary">
                <span className="h-2 w-2 rounded-full bg-primary" />
                Transport international Maroc-Europe
              </motion.div>

              <motion.h1 variants={heroItem} className="text-[36px] font-black leading-[1.12] tracking-normal text-[#102248] sm:text-[48px] lg:text-[56px]">
                La plateforme qui{" "}
                <span className="text-primary">connecte</span> les agences de{" "} transport
              </motion.h1>

              <motion.p variants={heroItem} className="mt-6 max-w-[520px] text-base leading-[1.6] text-slate-500">
                CargoTrust digitalise le transport international entre le Maroc et l'Europe - tracking en temps réel, gestion des colis, collaboration B2B entre agences.
              </motion.p>

              <motion.div variants={heroItem} className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-extrabold text-white shadow-lg shadow-orange-900/20 transition hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-xl"
                >
                  Demander une démo gratuite
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#tracking"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/60 px-6 text-sm font-extrabold text-[#102248] shadow-sm transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
                >
                  <Package className="h-5 w-5" />
                  Suivre un colis
                </a>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section id="find" className="bg-white px-6 py-16 lg:px-6">
          <SectionHeader
            eyebrow="Ce que nous faisons"
            title="Un seul outil pour tout gérer"
            text="De la réception du colis à la livraison finale, CargoTrust centralise tout sur une plateforme conçue pour les agences de transport international."
          />

          <div className="mx-auto mt-10 grid max-w-[1120px] grid-cols-1 gap-5 lg:grid-cols-3">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                  whileHover={{ y: -6 }}
                  className={`group rounded-[18px] p-6 transition-shadow duration-300 hover:shadow-xl ${item.className}`}
                >
                  <div className="mb-8 flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-md transition-transform duration-300 group-hover:scale-110">
                    <Icon className={`h-5 w-5 ${item.iconClassName}`} />
                  </div>
                  <h3 className="text-lg font-black text-[#102248]">{item.title}</h3>
                  <p className="mt-4 max-w-[360px] text-sm leading-[1.55] text-slate-500">{item.text}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-500">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section id="tracking" className="bg-slate-50 px-6 py-16 lg:px-6">
          <SectionHeader eyebrow="Essayez maintenant" title="Tout accessible en un instant" />
          <TrackingDemo />
        </section>

        <section className="bg-[#102248] px-6 py-12 text-center lg:px-6">
          <div className="mx-auto grid max-w-[1120px] grid-cols-2 gap-8 lg:grid-cols-4">
            {[
              { value: 500, suffix: "+", label: "Agences actives" },
              { value: 15, suffix: " pays", label: "Présence internationale" },
              { value: 50000, suffix: "+", label: "Colis trackés / mois" },
              { value: 98, suffix: "%", label: "Satisfaction client" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="lg:border-r lg:border-white/10 lg:last:border-r-0"
              >
                <div className="text-[34px] font-black leading-none text-primary lg:text-[40px]">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-3 text-base font-medium text-slate-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="agencies" className="bg-white px-6 py-16 lg:px-6">
          <SectionHeader eyebrow="Fonctionnalités" title="Tout ce dont vos agences ont besoin" />

          <div className="mx-auto mt-10 grid max-w-[1120px] grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {features.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  whileHover={{ y: -4 }}
                  className="group rounded-[18px] border border-slate-100 bg-white p-6 transition-all duration-300 hover:border-orange-200 hover:shadow-lg"
                >
                  <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-orange-100">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-black text-[#102248]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-[1.55] text-slate-400">{item.text}</p>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section className="bg-slate-50 px-6 py-16 lg:px-6">
          <SectionHeader eyebrow="Comment ça marche" title="Opérationnel en 24h" />

          <div className="relative mx-auto mt-12 grid max-w-[1120px] grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="absolute left-[10%] right-[10%] top-[40px] hidden origin-left border-t-2 border-dashed border-slate-200 xl:block"
            />
            {process.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="relative text-center"
                >
                  <div className="relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-slate-200 bg-white text-primary shadow-md">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="mt-5 text-base font-black text-orange-200">{String(index + 1).padStart(2, "0")}</div>
                  <h3 className="mt-2 text-lg font-black text-[#102248]">{item.title}</h3>
                  <p className="mx-auto mt-3 max-w-[260px] text-sm leading-[1.55] text-slate-400">{item.text}</p>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section className="bg-white px-6 py-16 lg:px-6">
          <SectionHeader eyebrow="Abonnement" title="Un tarif simple et transparent" />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="relative mx-auto mt-8 max-w-[720px] overflow-hidden rounded-[22px] bg-[#102248] px-8 py-10 text-center text-white shadow-2xl shadow-slate-950/20"
          >
            <motion.div
              animate={{ scale: [1, 1.16, 1], opacity: [0.05, 0.1, 0.05] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-24 -left-20 h-60 w-60 rounded-full bg-white"
            />
            <motion.div
              animate={{ scale: [1, 1.12, 1], opacity: [0.1, 0.16, 0.1] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white"
            />
            <div className="relative">
              <div className="text-base font-extrabold text-primary">Prix de lancement</div>
              <div className="mt-3 flex items-end justify-center gap-3">
                <span className="text-[64px] font-black leading-none"><CountUp value={500} /></span>
                <span className="mb-3 text-[28px] font-black text-slate-400">DH</span>
              </div>
              <div className="mt-1 text-base font-semibold text-slate-400">par mois · par agence</div>
              <div className="mx-auto mt-7 flex max-w-[620px] flex-wrap justify-center gap-x-6 gap-y-4 text-sm font-semibold text-slate-300">
                {["Colis illimités", "5 utilisateurs inclus", "Support prioritaire", "CargoShare Network", "Analytics avancés"].map((item, index) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + index * 0.07 }}
                    className="inline-flex items-center gap-2"
                  >
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    {item}
                  </motion.span>
                ))}
              </div>
              <a
                href="#contact"
                className="mt-8 inline-flex h-12 items-center justify-center rounded-xl bg-primary px-10 text-base font-black text-white shadow-lg shadow-slate-950/20 transition hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-xl"
              >
                Essai gratuit - 30 jours
              </a>
            </div>
          </motion.div>
        </section>

        <section id="contact" className="bg-slate-50 px-6 py-16 lg:px-6">
          <div className="mx-auto grid max-w-[1060px] grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <Reveal direction="left">
              <div className="text-base font-black uppercase tracking-[0.18em] text-primary">Contact</div>
              <h2 className="mt-5 text-[34px] font-black leading-[1.12] text-[#102248]">
                Vous êtes une agence de transport ?
              </h2>
              <p className="mt-5 max-w-[480px] text-base leading-[1.6] text-slate-500">
                Rejoignez les premières agences qui digitalisent leur activité avec CargoTrust. Notre équipe vous accompagne dans l'onboarding et la configuration.
              </p>
              <div className="mt-8 space-y-4 text-base font-medium text-slate-500">
                <ContactLine icon={Phone} text="+212 (0) 6 XX XX XX XX" />
                <ContactLine icon={Mail} text="contact@cargotrust.ma" />
                <ContactLine icon={Clock3} text="Réponse sous 24h" />
              </div>
            </Reveal>

            <Reveal direction="right">
            <form className="rounded-[20px] border border-slate-200 bg-white p-7 shadow-md">
              <h3 className="mb-6 text-lg font-black text-[#102248]">Demander une démo gratuite</h3>
              <div className="space-y-4">
                {[
                  ["Nom de l'agence", "Ex: TransMaroc Express"],
                  ["Votre nom", "Ex: Ahmed Benali"],
                  ["Email professionnel", "ahmed@transmaroc.com"],
                  ["Pays", "Maroc / France / Espagne..."],
                ].map(([label, placeholder]) => (
                  <label key={label} className="block">
                    <span className="mb-2 block text-sm font-bold text-slate-400">{label}</span>
                    <Input
                      placeholder={placeholder}
                      className="h-11 rounded-xl border-slate-200 bg-slate-50 px-4 text-sm shadow-none placeholder:text-slate-300"
                    />
                  </label>
                ))}
              </div>
              <Button className="mt-6 h-12 w-full rounded-xl bg-primary text-base font-black text-white shadow-lg shadow-orange-900/10">
                <Send className="h-5 w-5" />
                Envoyer la demande
              </Button>
            </form>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-100 bg-white px-6 py-8 lg:px-6">
        <div className="mx-auto flex max-w-[1120px] flex-col items-center justify-between gap-5 lg:flex-row">
          <Logo />
          <div className="flex flex-wrap items-center justify-center gap-8 text-base font-medium text-slate-400">
            <a href="#find">Trouver une agence</a>
            <a href="#tracking">Suivi colis</a>
            <a href="#agencies">Pour les agences</a>
            <a href="#privacy">Confidentialité</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="text-base font-medium text-slate-300">© 2026 CargoTrust. Tous droits réservés.</div>
        </div>
      </footer>
    </div>
    </MotionConfig>
  );
}

function LandingNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="flex h-16 w-full items-center justify-between px-6 lg:px-6">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-500 lg:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-[#102248]">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <Link href="/login" className="hidden text-sm font-semibold text-slate-500 transition hover:text-[#102248] sm:inline">
            Connexion
          </Link>
          <a
            href="#contact"
            className="inline-flex h-10 items-center rounded-xl bg-primary px-5 text-sm font-extrabold text-white shadow-md shadow-orange-900/20 transition hover:bg-primary/90"
          >
            Demander une démo
          </a>
        </div>
      </div>
    </header>
  );
}

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white shadow-md shadow-orange-900/20">
        <Truck className="h-4 w-4" />
      </div>
      <span className="text-[21px] font-black tracking-normal text-[#102248]">
        Cargo<span className="text-primary">Trust</span>
      </span>
    </Link>
  );
}

function SectionHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <Reveal className="mx-auto max-w-[720px] text-center">
      <div className="text-sm font-black uppercase tracking-[0.18em] text-primary">{eyebrow}</div>
      <h2 className="mt-3 text-[30px] font-black leading-[1.15] text-[#102248] lg:text-[36px]">{title}</h2>
      {text ? <p className="mx-auto mt-4 max-w-[640px] text-base leading-[1.5] text-slate-500">{text}</p> : null}
    </Reveal>
  );
}

function ContactLine({ icon: Icon, text }: { icon: typeof Phone; text: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-primary shadow-md">
        <Icon className="h-4 w-4" />
      </span>
      {text}
    </div>
  );
}

const parcelStatuses = {
  pending: { label: "En attente", className: "border-amber-200 bg-amber-50 text-amber-700", progress: 12 },
  transit: { label: "En transit", className: "border-blue-200 bg-blue-50 text-blue-700", progress: 62 },
  delivered: { label: "Livré", className: "border-emerald-200 bg-emerald-50 text-emerald-700", progress: 100 },
  issue: { label: "Incident signalé", className: "border-red-200 bg-red-50 text-red-700", progress: 45 },
  delayed: { label: "Retardé", className: "border-amber-200 bg-amber-50 text-amber-700", progress: 45 },
  cancelled: { label: "Annulé", className: "border-red-200 bg-red-50 text-red-700", progress: 0 },
} as const;

type DemoParcel = {
  trackingNumber: string;
  origin: string;
  destination: string;
  weightKg: number;
  status: keyof typeof parcelStatuses;
  updatedAt: string;
};

type DemoTrackingEvent = {
  id: number;
  label: string;
  location: string;
  timestamp: string | null;
  done: boolean;
};

const demoTimeline: DemoTrackingEvent[] = [
  { id: 1, label: "Colis enregistré", location: "Agence Casablanca", timestamp: "2026-05-28T09:15:00.000Z", done: true },
  { id: 2, label: "Colis reçu à l'agence", location: "Agence Casablanca", timestamp: "2026-05-28T11:40:00.000Z", done: true },
  { id: 3, label: "En dépôt", location: "Entrepôt Casablanca", timestamp: "2026-05-29T14:30:00.000Z", done: true },
  { id: 4, label: "Chargé camion", location: "Entrepôt Casablanca", timestamp: "2026-05-30T07:10:00.000Z", done: true },
  { id: 5, label: "En route", location: "Tanger-Med", timestamp: "2026-05-31T08:45:00.000Z", done: true },
  { id: 6, label: "À la frontière", location: "Frontière Tanger-Med", timestamp: null, done: false },
  { id: 7, label: "Arrivé au pays de destination", location: "France", timestamp: null, done: false },
  { id: 8, label: "En livraison", location: "Agence locale", timestamp: null, done: false },
  { id: 9, label: "Livré", location: "Destination finale", timestamp: null, done: false },
];

function TrackingDemo() {
  const [trackingCode, setTrackingCode] = useState("");
  const [submittedCode, setSubmittedCode] = useState("");
  const normalizedCode = submittedCode.trim().toUpperCase();
  const parcel: DemoParcel | null = normalizedCode.startsWith("PA")
    ? {
        trackingNumber: normalizedCode,
        origin: "Casablanca",
        destination: "Paris",
        weightKg: 12.5,
        status: "transit",
        updatedAt: "2026-05-31T08:45:00.000Z",
      }
    : null;
  const hasNoResult = Boolean(normalizedCode) && !parcel;

  function submitTracking(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextCode = trackingCode.trim().toUpperCase();
    setTrackingCode(nextCode);
    setSubmittedCode(nextCode);
  }

  function tryExample() {
    setTrackingCode("PA-2026-58392");
    setSubmittedCode("PA-2026-58392");
  }

  return (
    <Reveal className="mx-auto mt-8 max-w-[760px]">
      <div className="mx-auto flex w-fit rounded-2xl border border-slate-200 bg-white p-2 shadow-md">
        <button type="button" className="flex h-10 items-center gap-2 rounded-xl bg-[#102248] px-5 text-sm font-extrabold text-white">
          <Package className="h-5 w-5" />
          Suivre un colis
        </button>
        <a href="#find" className="flex h-10 items-center gap-2 rounded-xl px-5 text-sm font-extrabold text-slate-400 transition hover:text-[#102248]">
          <Search className="h-5 w-5" />
          Trouver une agence
        </a>
      </div>

      <div className="mt-7 overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-md">
        <form onSubmit={submitTracking} className="p-5 sm:p-6">
          <label htmlFor="tracking-code" className="mb-2 block text-sm font-extrabold text-[#102248]">
            Numéro de suivi
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex h-12 flex-1 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/10">
              <Package className="h-5 w-5 shrink-0 text-slate-300" />
              <input
                id="tracking-code"
                value={trackingCode}
                onChange={(event) => setTrackingCode(event.target.value)}
                placeholder="Ex: PA-2026-58392"
                className="min-w-0 flex-1 bg-transparent text-sm font-semibold uppercase text-[#102248] outline-none placeholder:font-medium placeholder:normal-case placeholder:text-slate-300"
                autoComplete="off"
              />
            </div>
            <Button type="submit" disabled={!trackingCode.trim()} className="h-12 rounded-xl bg-primary px-6 text-sm font-extrabold text-white">
              <Search className="h-5 w-5" />
              Suivre
            </Button>
          </div>
          {!normalizedCode ? (
            <button type="button" onClick={tryExample} className="mt-4 text-sm font-semibold text-primary transition hover:text-primary/80">
              → Voir un exemple de suivi
            </button>
          ) : null}
        </form>

        <AnimatePresence mode="wait">
          {hasNoResult ? <TrackingNotFound key={`not-found-${normalizedCode}`} code={normalizedCode} onRetry={() => setSubmittedCode("")} /> : null}
          {parcel ? <TrackingResult key={parcel.trackingNumber} parcel={parcel} timeline={demoTimeline} /> : null}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

function TrackingNotFound({ code, onRetry }: { code: string; onRetry: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3 }}
      className="overflow-hidden border-t border-slate-100 bg-slate-50/60 px-6 py-8 text-center"
    >
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-red-100 bg-red-50 text-red-500">
        <AlertCircle className="h-7 w-7" />
      </span>
      <h3 className="mt-4 text-lg font-black text-[#102248]">Numéro de suivi introuvable</h3>
      <p className="mx-auto mt-2 max-w-[470px] text-sm leading-6 text-slate-500">
        Aucun colis ne correspond à <span className="font-bold text-[#102248]">{code}</span>. Vérifiez le numéro saisi ou contactez votre agence.
      </p>
      <button type="button" onClick={onRetry} className="mt-5 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#102248] shadow-sm transition hover:border-slate-300">
        <RefreshCw className="h-4 w-4 text-primary" />
        Réessayer
      </button>
    </motion.div>
  );
}

function TrackingResult({
  parcel,
  timeline,
}: {
  parcel: DemoParcel;
  timeline: DemoTrackingEvent[];
}) {
  const status = parcelStatuses[parcel.status];
  const lastUpdated = new Date(parcel.updatedAt).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.35 }}
      className="overflow-hidden border-t border-slate-100"
    >
      <div className="bg-[#102248] px-6 py-5 text-white sm:px-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Colis trouvé</p>
            <h3 className="mt-1 font-mono text-xl font-black">{parcel.trackingNumber}</h3>
          </div>
          <span className={`rounded-full border px-3 py-1 text-xs font-extrabold ${status.className}`}>{status.label}</span>
        </div>
        <div className="mt-5 flex items-center gap-3 text-sm font-bold">
          <span>{parcel.origin}</span>
          <span className="relative h-0.5 flex-1 bg-white/20">
            <motion.span
              initial={{ width: 0 }}
              animate={{ width: `${status.progress}%` }}
              transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
              className="absolute inset-y-0 left-0 bg-primary"
            />
            <motion.span
              initial={{ left: "-7px" }}
              animate={{ left: `calc(${status.progress}% - 7px)` }}
              transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
              className="absolute -top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-primary shadow-md"
            />
          </span>
          <span>{parcel.destination}</span>
        </div>
      </div>

      <div className="grid gap-0 border-b border-slate-100 sm:grid-cols-2 lg:grid-cols-4">
        <TrackingFact label="Dernière mise à jour" value={lastUpdated} />
        <TrackingFact label="Poids du colis" value={`${parcel.weightKg} kg`} />
        <TrackingFact label="Destination" value={parcel.destination} />
        <TrackingFact label="Statut" value={status.label} />
      </div>

      <div className="px-6 py-6 sm:px-7">
        <h4 className="text-sm font-black text-[#102248]">Historique du colis</h4>
        <div className="mt-5 space-y-0">
          {timeline.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: 0.2 + index * 0.06 }}
              className="flex gap-4"
            >
              <div className="flex flex-col items-center">
                <span className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${step.done ? "border-primary bg-primary text-white" : "border-slate-200 bg-white text-slate-300"}`}>
                  {step.done ? <CheckCircle2 className="h-4 w-4" /> : <span className="h-2 w-2 rounded-full bg-slate-200" />}
                </span>
                {index < timeline.length - 1 ? <span className={`min-h-10 w-0.5 flex-1 ${step.done ? "bg-primary/25" : "bg-slate-100"}`} /> : null}
              </div>
              <div className="pb-5">
                <p className={`text-sm font-bold ${step.done ? "text-[#102248]" : "text-slate-300"}`}>{step.label}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5" />
                  {step.location}
                  {step.timestamp ? ` · ${new Date(step.timestamp).toLocaleDateString("fr-FR")}` : ""}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function TrackingFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-slate-100 px-6 py-4 last:border-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
      <p className="text-xs font-semibold text-slate-400">{label}</p>
      <p className="mt-1 truncate text-sm font-black text-[#102248]">{value}</p>
    </div>
  );
}

function Reveal({
  children,
  className,
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  direction?: "up" | "left" | "right";
}) {
  const offset = direction === "left" ? { x: -24 } : direction === "right" ? { x: 24 } : { y: 20 };

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const prefersReducedMotion = useReducedMotion();
  const [currentValue, setCurrentValue] = useState(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) {
      if (prefersReducedMotion) setCurrentValue(value);
      return;
    }

    let animationFrame = 0;
    const startTime = performance.now();
    const duration = 1500;

    function update(now: number) {
      const progress = Math.min((now - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCurrentValue(Math.round(value * easedProgress));
      if (progress < 1) animationFrame = requestAnimationFrame(update);
    }

    animationFrame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, prefersReducedMotion, value]);

  return <span ref={ref}>{currentValue.toLocaleString("en-US")}{suffix}</span>;
}
