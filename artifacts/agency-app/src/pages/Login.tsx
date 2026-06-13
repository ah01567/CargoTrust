import {
  ArrowRight,
  Box,
  Clock3,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Package,
  ShieldCheck,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { Link, useLocation } from "wouter";
import loginPreview from "@/Img/Login-img.png";

const nav = [
  { label: "Trouver une agence", href: "/#find" },
  { label: "Suivi colis", href: "/#tracking" },
  { label: "Pour les agences", href: "/#agencies" },
  { label: "Contact", href: "/#contact" },
];

const advantages = [
  {
    icon: Clock3,
    title: "Suivi colis en temps réel",
    text: "Visualisez l'état de vos expéditions à chaque étape.",
  },
  {
    icon: Users,
    title: "Collaboration B2B entre agences",
    text: "Travaillez avec vos partenaires en toute simplicité.",
  },
  {
    icon: ShieldCheck,
    title: "Données sécurisées et centralisées",
    text: "Vos informations sont protégées et toujours disponibles.",
  },
];

export default function Login() {
  const [, setLocation] = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").toLowerCase();
    setAuthError("");

    if (email.endsWith("@chauffeur.com")) {
      window.localStorage.setItem("cargotrust_chauffeur_auth", "true");
      window.localStorage.setItem("cargotrust_chauffeur_email", email);
      setLocation("/chauffeur");
      return;
    }

    if (email.endsWith("@cargotrust.com")) {
      window.localStorage.setItem("cargotrust_admin_auth", "true");
      window.localStorage.setItem("cargotrust_admin_email", email);
      setLocation("/admin");
      return;
    }

    setAuthError("Accès non autorisé");
  }

  return (
    <div className="min-h-[100dvh] bg-[#fbfdff] text-[#102248]">
      <LoginNav />

      <main className="relative overflow-hidden px-5 py-6 sm:px-7 lg:h-[calc(100dvh-68px)] lg:px-10 lg:py-4">
        <div className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_16%_20%,rgba(232,130,12,0.06),transparent_18%),radial-gradient(circle_at_87%_78%,rgba(59,130,246,0.06),transparent_20%)]" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 border-r border-slate-100/60 bg-[linear-gradient(to_right,rgba(226,232,240,0.32)_1px,transparent_1px),linear-gradient(to_bottom,rgba(226,232,240,0.32)_1px,transparent_1px)] bg-[size:48px_48px] opacity-60" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 border-l border-slate-100/60 bg-[linear-gradient(to_right,rgba(226,232,240,0.32)_1px,transparent_1px),linear-gradient(to_bottom,rgba(226,232,240,0.32)_1px,transparent_1px)] bg-[size:48px_48px] opacity-60" />

        <div className="relative mx-auto grid max-w-[1120px] gap-5 lg:h-full lg:grid-cols-[1.04fr_0.96fr]">
          <motion.section
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="hidden min-h-0 rounded-[20px] border border-slate-100 bg-white/90 p-6 shadow-[0_16px_45px_rgba(15,35,72,0.06)] lg:flex lg:flex-col"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50/60 px-3.5 py-1.5 text-xs font-bold text-primary">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Plateforme transport Maroc-Europe
            </div>

            <h1 className="mt-5 text-[24px] font-black leading-tight text-[#102248]">
              Bienvenue sur CargoTrust
            </h1>
            <p className="mt-3 max-w-[610px] text-sm leading-6 text-slate-500">
              CargoTrust accompagne les agences de transport entre le Maroc et l'Europe. Gérez vos expéditions,
              suivez vos colis en temps réel et collaborez avec vos partenaires en toute sécurité.
            </p>

            <div className="mt-4 space-y-2.5">
              {advantages.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="group flex items-center gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-orange-100 bg-orange-50 text-primary shadow-sm transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h2 className="text-sm font-extrabold text-[#102248]">{item.title}</h2>
                      <p className="mt-1 text-sm text-slate-500">{item.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 min-h-0 flex-1 overflow-hidden rounded-[16px] border border-slate-200 bg-slate-50 shadow-inner">
              <img
                src={loginPreview}
                alt="Aperçu du tableau de bord CargoTrust"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            className="flex rounded-[20px] border border-slate-100 bg-white/90 p-6 shadow-[0_16px_45px_rgba(15,35,72,0.06)] sm:p-8 lg:min-h-0 lg:items-center lg:p-8"
          >
            <div className="mx-auto w-full max-w-[510px]">
              <h2 className="text-[26px] font-black leading-tight text-[#102248] sm:text-[28px]">
                Connexion à votre espace
              </h2>
              <p className="mt-3 max-w-[460px] text-sm leading-6 text-slate-500">
                Accédez à votre tableau de bord CargoTrust et gérez vos expéditions en toute simplicité.
              </p>

              <form onSubmit={handleSubmit} className="mt-7">
                <label className="block">
                  <span className="mb-3 block text-sm font-extrabold text-[#29416d]">Email professionnel</span>
                  <span className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 transition focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/10">
                    <Mail className="h-5 w-5 shrink-0 text-[#29416d]" />
                    <input
                      name="email"
                      type="email"
                      placeholder="Ex: ahmed@transmaroc.com"
                      className="min-w-0 flex-1 bg-transparent text-sm font-medium text-[#102248] outline-none placeholder:text-slate-300"
                      required
                    />
                  </span>
                </label>

                <label className="mt-6 block">
                  <span className="mb-3 block text-sm font-extrabold text-[#29416d]">Mot de passe</span>
                  <span className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 transition focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/10">
                    <LockKeyhole className="h-5 w-5 shrink-0 text-[#29416d]" />
                    <input
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Votre mot de passe"
                      className="min-w-0 flex-1 bg-transparent text-sm font-medium text-[#102248] outline-none placeholder:text-slate-300"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((current) => !current)}
                      className="rounded-md p-1 text-[#29416d] transition hover:bg-slate-50 hover:text-primary"
                      aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </span>
                </label>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm">
                  <label className="flex cursor-pointer items-center gap-2.5 font-medium text-slate-500">
                    <input type="checkbox" className="h-4 w-4 rounded border-slate-300 accent-orange-500" />
                    Se souvenir de moi
                  </label>
                  <a href="#forgot-password" className="font-semibold text-primary transition hover:text-primary/80">
                    Mot de passe oublié ?
                  </a>
                </div>

                <button
                  type="submit"
                  className="group mt-6 flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-primary text-sm font-extrabold text-white shadow-lg shadow-orange-900/15 transition hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-xl"
                >
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  Se connecter
                </button>
                {authError && (
                  <p role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
                    {authError}
                  </p>
                )}
              </form>

              <div className="my-5 flex items-center gap-4 text-xs font-bold text-slate-400">
                <span className="h-px flex-1 bg-slate-200" />
                ou
                <span className="h-px flex-1 bg-slate-200" />
              </div>

              <Link
                href="/#contact"
                className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white text-sm font-extrabold text-[#102248] transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
              >
                <Box className="h-5 w-5" />
                Demander une démo
              </Link>

              <div className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-slate-400">
                <ShieldCheck className="h-5 w-5 text-slate-400" />
                Accès sécurisé
              </div>
            </div>
          </motion.section>
        </div>
      </main>
    </div>
  );
}

function LoginNav() {
  return (
    <header className="border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[68px] max-w-[1600px] items-center justify-between gap-6 px-5 sm:px-7 lg:px-10">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-md shadow-orange-900/20">
            <Package className="h-5 w-5" />
          </span>
          <span className="text-[22px] font-black tracking-tight text-[#102248]">
            Cargo<span className="text-primary">Trust</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-12 text-sm font-semibold text-[#29416d] lg:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-primary">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <span className="hidden text-sm font-bold text-[#29416d] sm:inline">Connexion</span>
          <Link
            href="/#contact"
            className="inline-flex h-11 items-center rounded-xl bg-primary px-5 text-sm font-extrabold text-white shadow-md shadow-orange-900/15 transition hover:bg-primary/90"
          >
            Demander une démo
          </Link>
        </div>
      </div>
    </header>
  );
}
