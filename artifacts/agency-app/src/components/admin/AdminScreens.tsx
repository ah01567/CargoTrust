import { motion } from "framer-motion";
import { Check, ChevronRight, Lock, Send, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import {
  agencies, auditLogs, capacities, cities, collaborations, complaints, conversations, countries,
  countryData, notifications, parcels, payments, revenueData, routes, subscriptions, trustScores, users,
} from "@/data/adminMockData";
import {
  DataTable, DonutChart, fieldClass, KpiCard, PageIntro, Panel, primaryButton, StatusBadge, TrendChart,
  type Column,
} from "@/components/admin/AdminUI";

const columns = (items: [string, string, boolean?][]): Column[] => items.map(([key, label, badge]) => ({ key, label, badge }));

export function DashboardScreen() {
  return <><PageIntro title="Tableau de Bord" description="Vue d'ensemble de l'activité CargoTrust au 5 juin 2026." />
    <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.07 } } }} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
      <KpiCard label="Total Agences" value="47" detail="+6,8 % ce mois" /><KpiCard label="Colis ce mois" value="3 842" detail="+13,3 %" />
      <KpiCard label="Revenus ce mois" value="23 500 DH" detail="+11,9 %" /><KpiCard label="Abonnements actifs" value="41" detail="87 % du réseau" />
      <KpiCard label="Réclamations ouvertes" value="8" detail="3 prioritaires" /><KpiCard label="Collaborations CargoShare" value="126" detail="+18 ce mois" />
    </motion.div>
    <div className="mt-5 grid gap-5 xl:grid-cols-2"><Panel title="Revenus des 6 derniers mois"><TrendChart data={revenueData} /></Panel><Panel title="Colis par pays"><TrendChart data={countryData} dataKey="colis" type="bar" /></Panel></div>
    <div className="mt-5 grid gap-5 xl:grid-cols-2">
      <Panel title="Agences récemment inscrites"><MiniTable rows={agencies.slice(0, 5)} keys={["nom", "ville", "abonnement", "creation"]} /></Panel>
      <Panel title="Réclamations récentes"><MiniTable rows={complaints} keys={["colis", "agence", "statut", "date"]} /></Panel>
    </div>
  </>;
}

function MiniTable({ rows, keys }: { rows: Record<string, string | number>[]; keys: string[] }) {
  return <div className="overflow-x-auto"><table className="w-full text-sm"><tbody>{rows.map((row, index) => <tr key={index}>{keys.map((key) => <td key={key} className="border-b border-slate-100 px-2 py-3 font-medium">{/statut|abonnement/.test(key) ? <StatusBadge value={row[key]} /> : row[key]}</td>)}</tr>)}</tbody></table></div>;
}

const tableConfigs = {
  agencies: { title: "Liste des Agences", description: "Recherchez, filtrez et administrez les agences du réseau.", rows: agencies, columns: columns([["nom", "Nom agence"], ["pays", "Pays"], ["ville", "Ville"], ["proprietaire", "Propriétaire"], ["abonnement", "Abonnement", true], ["statut", "Statut", true], ["badge", "Badge", true], ["creation", "Date création"]]), actions: ["Voir", "Suspendre", "Supprimer"], filters: ["Actif", "Expiré", "Suspendu", "Vérifié"] },
  users: { title: "Liste des Utilisateurs", description: "Comptes utilisateurs de toutes les agences.", rows: users, columns: columns([["nom", "Nom"], ["email", "Email"], ["role", "Rôle"], ["agence", "Agence"], ["statut", "Statut", true], ["connexion", "Dernière connexion"]]), actions: ["Voir", "Suspendre"], filters: ["Propriétaire", "Manager", "Employé", "Chauffeur"] },
  subscriptions: { title: "Liste des Abonnements", description: "Suivi des contrats et échéances.", rows: subscriptions, columns: columns([["agence", "Agence"], ["plan", "Plan"], ["prix", "Prix"], ["debut", "Date début"], ["expiration", "Date expiration"], ["statut", "Statut", true]]), actions: ["Activer", "Suspendre", "Prolonger"] },
  payments: { title: "Liste des Paiements", description: "Historique financier consolidé.", rows: payments, columns: columns([["reference", "Référence"], ["agence", "Agence"], ["montant", "Montant"], ["type", "Type"], ["mode", "Mode paiement"], ["date", "Date"], ["statut", "Statut", true]]), actions: ["Voir"] },
  parcels: { title: "Tous les Colis", description: "Suivi global des expéditions du réseau.", rows: parcels, columns: columns([["numero", "N° Colis"], ["agence", "Agence"], ["expediteur", "Expéditeur"], ["destination", "Destination"], ["statut", "Statut", true], ["date", "Date création"]]), actions: ["Voir"] },
  countries: { title: "Pays", description: "Marchés actifs sur CargoTrust.", rows: countries, columns: columns([["nom", "Nom pays"], ["code", "Code"], ["agences", "Agences actives"], ["statut", "Statut", true]]), actions: ["Activer", "Désactiver"] },
  cities: { title: "Villes", description: "Implantation géographique des agences.", rows: cities, columns: columns([["ville", "Ville"], ["pays", "Pays"], ["agences", "Agences"], ["statut", "Statut", true]]), actions: ["Modifier"] },
  routes: { title: "Routes & Destinations", description: "Flux internationaux les plus actifs.", rows: routes, columns: columns([["route", "Route"], ["agences", "Agences actives"], ["colis", "Colis ce mois"], ["statut", "Statut", true]]), actions: ["Voir"] },
  capacities: { title: "Capacités Publiées", description: "Offres de transport disponibles dans CargoShare.", rows: capacities, columns: columns([["agence", "Agence"], ["depart", "Départ"], ["destination", "Destination"], ["date", "Date départ"], ["capacite", "Capacité dispo"], ["prix", "Prix"], ["statut", "Statut", true]]), actions: ["Voir"] },
  collaborations: { title: "Collaborations", description: "Accords B2B réalisés via CargoShare.", rows: collaborations, columns: columns([["demandeuse", "Agence demandeuse"], ["hote", "Agence hôte"], ["route", "Route"], ["date", "Date"], ["statut", "Statut", true]]), actions: ["Voir détail"] },
  complaints: { title: "Toutes les Réclamations", description: "Traitement centralisé des litiges clients.", rows: complaints, columns: columns([["reference", "Réf"], ["colis", "Colis"], ["client", "Client"], ["agence", "Agence"], ["motif", "Motif"], ["statut", "Statut", true], ["date", "Date"]]), actions: ["Voir", "Assigner", "Clôturer"] },
  notifications: { title: "Historique Notifications", description: "Annonces diffusées aux agences.", rows: notifications, columns: columns([["titre", "Titre"], ["message", "Message"], ["destinataires", "Destinataires"], ["date", "Date envoi"], ["statut", "Statut", true]]), actions: ["Voir"] },
  badges: { title: "Gestion des Badges", description: "Attribution du badge de confiance CargoTrust.", rows: agencies.slice(0, 5).map((item) => ({ agence: item.nom, badge: item.badge, date: item.badge === "Vérifié" ? item.creation : "—" })), columns: columns([["agence", "Agence"], ["badge", "Badge actuel", true], ["date", "Date attribution"]]), actions: ["Attribuer", "Révoquer"] },
  trust: { title: "Trust Scores", description: "Indicateurs de confiance calculés sur l'activité réseau.", rows: trustScores, columns: columns([["agence", "Agence"], ["score", "Score /100"], ["collaborations", "Collaborations réussies"], ["reclamations", "Taux réclamation"], ["ponctualite", "Ponctualité"], ["badge", "Badge", true]]), actions: ["Voir"] },
  audit: { title: "Audit Logs", description: "Journal immuable des actions administratives.", rows: auditLogs, columns: columns([["date", "Date/heure"], ["utilisateur", "Utilisateur"], ["action", "Action"], ["entite", "Entité concernée"], ["ip", "IP"]]), actions: [] },
} as const;

export function TableScreen({ kind }: { kind: keyof typeof tableConfigs }) {
  const config = tableConfigs[kind];
  return <><PageIntro title={config.title} description={config.description} action={kind === "agencies" ? <Link href="/admin/agences/creer" className={primaryButton}>Créer une agence</Link> : undefined} /><DataTable rows={[...config.rows]} columns={[...config.columns]} actions={[...config.actions]} filters={"filters" in config ? [...config.filters] : []} /></>;
}

export function AgencyDetailScreen() {
  const [tab, setTab] = useState("Profil");
  const tabs = ["Profil", "Employés", "Colis", "Paiements", "Abonnement"];
  return <><PageIntro title="AtlasShipping" description="Profil agence · Tanger, Maroc" action={<StatusBadge value="Actif jusqu'au 31/12/2026" />} />
    <Panel><div className="flex flex-wrap items-center gap-5"><div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#0B1E3D] text-2xl font-black text-[#C9A84C]">AS</div><div><h2 className="text-xl font-black">AtlasShipping</h2><p className="text-sm text-slate-500">Propriétaire : Youssef Alami · Tanger, Maroc</p><p className="mt-2 text-sm font-bold text-emerald-600">Badge vérifié · Trust Score 94/100</p></div></div>
      <div className="mt-6 flex gap-2 overflow-x-auto">{tabs.map((item) => <button key={item} onClick={() => setTab(item)} className={`rounded-lg px-4 py-2 text-sm font-bold ${tab === item ? "bg-[#0B1E3D] text-white" : "bg-slate-100 text-slate-600"}`}>{item}</button>)}</div>
    </Panel>
    <div className="mt-5"><AgencyTab tab={tab} /></div>
  </>;
}

function AgencyTab({ tab }: { tab: string }) {
  if (tab === "Employés") return <DataTable rows={users.filter((item) => item.agence === "AtlasShipping").slice(0, 4)} columns={columns([["nom", "Nom"], ["role", "Rôle"], ["email", "Email"], ["statut", "Statut", true]])} />;
  if (tab === "Colis") return <DataTable rows={parcels.filter((item) => item.agence === "AtlasShipping")} columns={columns([["numero", "Numéro"], ["destination", "Destination"], ["statut", "Statut", true], ["date", "Date"]])} />;
  if (tab === "Paiements") return <DataTable rows={payments.filter((item) => item.agence === "AtlasShipping")} columns={columns([["reference", "Référence"], ["montant", "Montant"], ["date", "Date"], ["mode", "Méthode"], ["statut", "Statut", true]])} />;
  if (tab === "Abonnement") return <Panel title="Founding Agencies"><div className="grid gap-4 sm:grid-cols-3"><Info label="Début" value="01/01/2026" /><Info label="Expiration" value="31/12/2026" /><Info label="Prix" value="500 DH/mois" /></div><div className="mt-6 flex gap-2"><button className={primaryButton}>Activer</button><button className="rounded-xl bg-amber-100 px-4 py-2 text-sm font-bold text-amber-800">Suspendre</button><button className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold">Prolonger</button></div></Panel>;
  return <Panel title="Informations générales"><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"><Info label="Pays / Ville" value="Maroc · Tanger" /><Info label="Adresse" value="12 Avenue Mohammed VI, Tanger" /><Info label="Téléphone" value="+212 539 88 41 20" /><Info label="WhatsApp" value="+212 661 25 44 10" /><Info label="Email" value="contact@atlasshipping.com" /><Info label="Horaires" value="Lun-Sam · 08:00-19:00" /><Info label="Destinations" value="France, Espagne, Belgique, Italie" /><Info label="Services" value="Colis, fret, express, CargoShare" /><Info label="Statut" value="Actif · Vérifié" /></div></Panel>;
}

function Info({ label, value }: { label: string; value: string }) { return <div><p className="text-xs font-bold uppercase text-slate-400">{label}</p><p className="mt-1 text-sm font-bold">{value}</p></div>; }

export function CreateAgencyScreen() {
  const [sent, setSent] = useState(false);
  return <><PageIntro title="Créer une Agence" description="Ajoutez une nouvelle organisation au réseau CargoTrust." /><Panel><form onSubmit={(event) => { event.preventDefault(); setSent(true); }} className="grid gap-5 sm:grid-cols-2">
    {["Nom de l'agence", "Pays", "Ville", "Adresse", "Téléphone", "WhatsApp", "Email propriétaire", "Mot de passe initial", "Destinations couvertes"].map((label) => <label key={label} className={label === "Destinations couvertes" ? "sm:col-span-2" : ""}><span className="mb-2 block text-sm font-bold">{label}</span><input required className={fieldClass} /></label>)}
    <label><span className="mb-2 block text-sm font-bold">Plan abonnement</span><select className={fieldClass}><option>Founding Agencies · 500 DH/mois</option></select></label>
    <fieldset className="sm:col-span-2"><legend className="mb-2 text-sm font-bold">Services proposés</legend><div className="flex flex-wrap gap-4">{["Colis", "Fret", "Express", "Documents", "CargoShare"].map((item) => <label key={item} className="flex items-center gap-2 text-sm"><input type="checkbox" />{item}</label>)}</div></fieldset>
    <div className="sm:col-span-2"><button className={primaryButton}>Créer l'agence</button>{sent && <span className="ml-3 text-sm font-bold text-emerald-600">Agence créée avec succès.</span>}</div>
  </form></Panel></>;
}

export function PlansScreen() {
  const plans = [
    { title: "Founding Agencies", price: "500 DH/mois", features: "Dashboard, CRM, Colis, QR, Tracking, Employés, CargoShare, Support de base" },
    { title: "Setup optionnel", price: "À définir", features: "Création compte, configuration et formation de l'équipe" },
    { title: "Options futures", price: "À définir", features: "WhatsApp API, GPS live et badge premium" },
  ];
  return <><PageIntro title="Plans & Tarifs" description="Configuration commerciale de la plateforme." /><div className="grid gap-5 lg:grid-cols-3">{plans.map((plan) => <Panel key={plan.title}><p className="text-sm font-bold text-[#C9A84C]">{plan.title}</p><p className="mt-3 text-2xl font-black">{plan.price}</p><p className="mt-4 min-h-20 text-sm leading-6 text-slate-500">{plan.features}</p><button className={`${primaryButton} mt-5 w-full`}>Modifier</button></Panel>)}</div></>;
}

export function RevenueScreen() {
  const agencyRevenue = agencies.slice(0, 7).map((item, index) => ({ agence: item.nom, pays: item.pays, revenus: `${[4200, 3600, 3100, 2850, 2700, 2300, 1900][index]} DH`, statut: "Payé" }));
  return <><PageIntro title="Analytiques Revenus" description="Performance financière mensuelle et répartition géographique." /><div className="grid gap-4 sm:grid-cols-3"><KpiCard label="Total revenus" value="23 500 DH" detail="+11,9 % vs mai" /><KpiCard label="Revenu moyen / agence" value="573 DH" /><KpiCard label="Paiements collectés" value="94 %" /></div><div className="mt-5 grid gap-5 xl:grid-cols-2"><Panel title="Tendance sur 6 mois"><TrendChart data={revenueData} /></Panel><Panel title="Revenus par pays"><DonutChart data={countryData} /></Panel></div><div className="mt-5"><DataTable rows={agencyRevenue} columns={columns([["agence", "Agence"], ["pays", "Pays"], ["revenus", "Revenus ce mois"], ["statut", "Statut", true]])} /></div></>;
}

export function MessagesScreen() {
  const [selected, setSelected] = useState(0);
  return <><PageIntro title="Messages B2B" description="Accès lecture seule — Intervention litige uniquement" /><div className="grid gap-5 lg:grid-cols-[360px_1fr]"><Panel>{conversations.map((item, index) => <button key={item.agence} onClick={() => setSelected(index)} className={`mb-2 w-full rounded-xl p-3 text-left ${selected === index ? "bg-[#0B1E3D] text-white" : "bg-slate-50"}`}><p className="text-sm font-black">{item.agence}</p><p className={`mt-1 text-xs ${selected === index ? "text-slate-300" : "text-slate-500"}`}>{item.preview}</p><p className="mt-2 text-[11px] font-bold text-[#C9A84C]">{item.date}</p></button>)}</Panel><Panel title={conversations[selected].agence}><div className="rounded-xl bg-amber-50 p-3 text-xs font-bold text-amber-700"><Lock className="mr-2 inline h-4 w-4" />Lecture seule. Intervention autorisée uniquement dans le cadre d'un litige.</div><div className="mt-6 space-y-4"><Chat side="left" text="Bonjour, la capacité est-elle toujours disponible pour notre expédition ?" /><Chat side="right" text="Oui, nous pouvons confirmer 500 kg sur ce départ." /><Chat side="left" text={conversations[selected].preview} /></div></Panel></div></>;
}
function Chat({ side, text }: { side: "left" | "right"; text: string }) { return <div className={`flex ${side === "right" ? "justify-end" : ""}`}><p className={`max-w-md rounded-2xl px-4 py-3 text-sm ${side === "right" ? "bg-[#0B1E3D] text-white" : "bg-slate-100"}`}>{text}</p></div>; }

export function AnnouncementScreen() {
  const [sent, setSent] = useState(false);
  return <><PageIntro title="Envoyer une Annonce" description="Diffusez une information aux membres du réseau." /><Panel><form onSubmit={(event) => { event.preventDefault(); setSent(true); }} className="max-w-3xl space-y-5"><label><span className="mb-2 block text-sm font-bold">Titre</span><input required className={fieldClass} /></label><label><span className="mb-2 block text-sm font-bold">Message</span><textarea required rows={6} className="w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-[#C9A84C]" /></label><label><span className="mb-2 block text-sm font-bold">Destinataires</span><select className={fieldClass}><option>Toutes les agences</option><option>Agences actives</option><option>Agences spécifiques</option></select></label><button className={primaryButton}><Send className="mr-2 inline h-4 w-4" />Envoyer</button>{sent && <p className="text-sm font-bold text-emerald-600">Annonce envoyée avec succès.</p>}</form></Panel></>;
}

export function GrowthScreen({ local = false }: { local?: boolean }) {
  if (local) return <><PageIntro title="Analytiques par Pays / Ville" description="Répartition territoriale et routes principales." /><div className="grid gap-5 xl:grid-cols-2"><Panel title="Colis par pays"><TrendChart data={countryData} dataKey="colis" type="bar" /></Panel><Panel title="Agences par ville"><TrendChart data={cities.slice(0, 5).map((item) => ({ nom: item.ville, agences: item.agences }))} dataKey="agences" type="bar" /></Panel></div><div className="mt-5"><DataTable rows={routes.slice(0, 5)} columns={columns([["route", "Top route"], ["agences", "Agences"], ["colis", "Volume mensuel"], ["statut", "Statut", true]])} /></div></>;
  return <><PageIntro title="Croissance Plateforme" description="Évolution des agences et des volumes depuis janvier 2026." /><div className="grid gap-4 sm:grid-cols-3"><KpiCard label="Croissance agences" value="+6,8 %" detail="vs mois dernier" /><KpiCard label="Croissance colis" value="+13,3 %" detail="vs mois dernier" /><KpiCard label="Croissance revenus" value="+11,9 %" detail="vs mois dernier" /></div><div className="mt-5 grid gap-5 xl:grid-cols-2"><Panel title="Agences enregistrées"><TrendChart data={revenueData} dataKey="agences" type="area" /></Panel><Panel title="Colis créés"><TrendChart data={revenueData} dataKey="colis" type="area" /></Panel></div></>;
}

export function RolesScreen() {
  const roles = ["Propriétaire", "Manager", "Réception", "Chauffeur", "Livreur"];
  const permissions = ["Gérer l'agence", "Gérer les employés", "Créer un colis", "Modifier un colis", "Scanner un QR", "Voir les revenus", "CargoShare"];
  return <><PageIntro title="Rôles & Permissions" description="Matrice en lecture seule pour le MVP." /><Panel><div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm"><thead><tr><th className="p-3 text-left">Permission</th>{roles.map((role) => <th key={role} className="p-3 text-center">{role}</th>)}</tr></thead><tbody>{permissions.map((permission, row) => <tr key={permission}><td className="border-t border-slate-100 p-3 font-bold">{permission}</td>{roles.map((role, col) => <td key={role} className="border-t border-slate-100 p-3 text-center">{row + col < 6 || (row > 1 && col > 1) ? <Check className="mx-auto h-4 w-4 text-emerald-600" /> : <span className="text-slate-300">—</span>}</td>)}</tr>)}</tbody></table></div></Panel></>;
}

export function SettingsScreen() {
  const [settings, setSettings] = useState({ registration: true, cargoShare: true, tracking: true, maintenance: false, payment: false });
  const rows = [
    ["registration", "Inscription agences ouverte", "Autorise les nouvelles demandes d'inscription."],
    ["cargoShare", "CargoShare Network", "Active les collaborations inter-agences."],
    ["tracking", "Tracking public", "Permet le suivi sans authentification."],
    ["maintenance", "Mode maintenance", "Bloque temporairement les accès publics."],
    ["payment", "Paiement en ligne", "Bientôt disponible."],
  ] as const;
  return <><PageIntro title="Paramètres Système" description="Fonctionnalités globales et disponibilité du service." /><div className="grid gap-4">{rows.map(([key, label, description]) => <Panel key={key}><div className="flex items-center justify-between gap-4"><div><p className="font-black">{label}{key === "payment" && <span className="ml-2 rounded-full bg-[#C9A84C]/20 px-2 py-1 text-[10px] text-[#8a6c1f]">Bientôt</span>}</p><p className="mt-1 text-sm text-slate-500">{description}</p></div><button disabled={key === "payment"} onClick={() => setSettings((current) => ({ ...current, [key]: !current[key] }))} className={`relative h-7 w-12 rounded-full transition ${settings[key] ? "bg-emerald-500" : "bg-slate-300"} disabled:opacity-60`}><span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${settings[key] ? "left-6" : "left-1"}`} /></button></div></Panel>)}</div></>;
}

export function InvoicesScreen() {
  const rows = payments.slice(0, 6).map((item, index) => ({ numero: `FAC-2026-${String(index + 1).padStart(3, "0")}`, agence: item.agence, montant: item.montant, emission: item.date, echeance: index === 4 ? "15/06/2026" : item.date, statut: index === 4 ? "En attente" : "Payée" }));
  return <><PageIntro title="Factures" description="Documents de facturation des agences." /><DataTable rows={rows} columns={columns([["numero", "N° Facture"], ["agence", "Agence"], ["montant", "Montant"], ["emission", "Émission"], ["echeance", "Échéance"], ["statut", "Statut", true]])} actions={["Télécharger"]} /></>;
}
