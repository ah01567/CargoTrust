import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { type ReactNode, useMemo, useState } from "react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import type { AdminRow } from "@/data/adminMockData";

export const chartColors = ["#C9A84C", "#0B1E3D", "#2563EB", "#16A34A", "#E67E22"];

export function PageIntro({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return <div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-2xl font-black text-[#0B1E3D]">{title}</h1><p className="mt-1 text-sm text-slate-500">{description}</p></div>{action}</div>;
}

export function Panel({ title, children, className = "" }: { title?: string; children: ReactNode; className?: string }) {
  return <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className={`rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm ${className}`}>{title && <h2 className="mb-4 font-black text-[#0B1E3D]">{title}</h2>}{children}</motion.section>;
}

export function StatusBadge({ value }: { value: string | number }) {
  const text = String(value);
  const tone = /Actif|Payé|Livré|Disponible|Accepté|Résolue|Terminé|Vérifié|Envoyée|Ouverte/.test(text)
    ? "bg-emerald-50 text-emerald-700"
    : /Suspendu|Expiré|Échoué|Annulé|Refusé|Complet/.test(text)
      ? "bg-red-50 text-red-700"
      : /attente|cours|Retardé|frontière|Réservé/.test(text)
        ? "bg-amber-50 text-amber-700"
        : "bg-blue-50 text-blue-700";
  return <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${tone}`}>{text}</span>;
}

export type Column = { key: string; label: string; badge?: boolean };

export function DataTable({ rows, columns, actions = ["Voir"], filters = [] }: { rows: AdminRow[]; columns: Column[]; actions?: string[]; filters?: string[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("Tous");
  const visible = useMemo(() => rows.filter((row) => {
    const matchesQuery = Object.values(row).some((value) => String(value).toLowerCase().includes(query.toLowerCase()));
    return matchesQuery && (filter === "Tous" || Object.values(row).some((value) => String(value) === filter || (filter === "Vérifié" && value === "Vérifié")));
  }), [rows, query, filter]);

  return <Panel>
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <label className="flex h-10 min-w-[240px] items-center gap-2 rounded-xl border border-slate-200 px-3"><Search className="h-4 w-4 text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher..." className="w-full bg-transparent text-sm outline-none" /></label>
      {filters.length > 0 && <div className="flex flex-wrap gap-2">{["Tous", ...filters].map((item) => <button key={item} onClick={() => setFilter(item)} className={`rounded-lg px-3 py-2 text-xs font-bold ${filter === item ? "bg-[#0B1E3D] text-white" : "bg-slate-100 text-slate-600"}`}>{item}</button>)}</div>}
    </div>
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead><tr>{columns.map((column) => <th key={column.key} className="border-b border-slate-200 px-3 py-3 text-xs font-bold uppercase tracking-wide text-slate-400">{column.label}</th>)}{actions.length > 0 && <th className="border-b border-slate-200 px-3 py-3 text-xs font-bold uppercase text-slate-400">Actions</th>}</tr></thead>
        <tbody>{visible.map((row, index) => <tr key={index} className="transition hover:bg-slate-50">{columns.map((column) => <td key={column.key} className="border-b border-slate-100 px-3 py-3 font-medium">{column.badge ? <StatusBadge value={row[column.key]} /> : row[column.key]}</td>)}{actions.length > 0 && <td className="border-b border-slate-100 px-3 py-3"><div className="flex gap-2">{actions.map((action) => <button key={action} className="whitespace-nowrap text-xs font-bold text-[#0B1E3D] hover:text-[#C9A84C]">{action}</button>)}</div></td>}</tr>)}</tbody>
      </table>
    </div>
    <p className="mt-4 text-xs font-semibold text-slate-400">{visible.length} résultat(s)</p>
  </Panel>;
}

export function KpiCard({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return <motion.div variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"><p className="text-xs font-bold uppercase tracking-wide text-slate-400">{label}</p><p className="mt-2 text-2xl font-black text-[#0B1E3D]">{value}</p>{detail && <p className="mt-2 text-xs font-semibold text-emerald-600">{detail}</p>}</motion.div>;
}

export function TrendChart({ data, dataKey = "revenus", type = "line" }: { data: Record<string, string | number>[]; dataKey?: string; type?: "line" | "area" | "bar" }) {
  return <div className="h-72"><ResponsiveContainer width="100%" height="100%">
    {type === "bar" ? <BarChart data={data}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey={data[0] && "nom" in data[0] ? "nom" : "mois"} /><YAxis /><Tooltip /><Bar dataKey={dataKey} fill="#C9A84C" radius={[6, 6, 0, 0]} /></BarChart>
      : type === "area" ? <AreaChart data={data}><defs><linearGradient id={`fill-${dataKey}`} x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#C9A84C" stopOpacity={0.4}/><stop offset="95%" stopColor="#C9A84C" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="mois"/><YAxis/><Tooltip/><Area type="monotone" dataKey={dataKey} stroke="#C9A84C" fill={`url(#fill-${dataKey})`} strokeWidth={3}/></AreaChart>
      : <LineChart data={data}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="mois" /><YAxis /><Tooltip /><Line type="monotone" dataKey={dataKey} stroke="#C9A84C" strokeWidth={3} dot={{ fill: "#0B1E3D" }} /></LineChart>}
  </ResponsiveContainer></div>;
}

export function DonutChart({ data }: { data: { nom: string; revenus: number }[] }) {
  return <div className="h-72"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={data} dataKey="revenus" nameKey="nom" innerRadius={65} outerRadius={100} paddingAngle={3}>{data.map((item, index) => <Cell key={item.nom} fill={chartColors[index % chartColors.length]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div>;
}

export const fieldClass = "h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none transition focus:border-[#C9A84C] focus:ring-4 focus:ring-[#C9A84C]/10";
export const primaryButton = "rounded-xl bg-[#0B1E3D] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#132e58]";
