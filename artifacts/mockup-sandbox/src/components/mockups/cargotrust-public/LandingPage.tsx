import { useRef, useState, useEffect, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Line, Stars, Html } from "@react-three/drei";
import { motion, AnimatePresence, useScroll, useTransform, useInView } from "framer-motion";
import * as THREE from "three";
import {
  Search, Package, MapPin, ArrowRight, Globe, Shield, Zap,
  TrendingUp, Users, CheckCircle, ChevronDown, Truck, Box,
  Phone, Mail, Star, Clock, BarChart3, Menu, X, Send,
  Navigation, Building2, PackageCheck, Plane
} from "lucide-react";

// ─── Color palette (light mode, logistics) ────────────────────────────

// ─── Geographic helpers ───────────────────────────────────────────────
const R = 1.22; // globe radius

/** Convert lat/lon (degrees) to a 3-D point on the sphere.
 *  Convention: lon=0 faces +Z, +Y is north pole. */
function geo(lat: number, lon: number, r = R): THREE.Vector3 {
  const φ = (lat * Math.PI) / 180;
  const λ = (lon * Math.PI) / 180;
  return new THREE.Vector3(
    r * Math.cos(φ) * Math.sin(λ),
    r * Math.sin(φ),
    r * Math.cos(φ) * Math.cos(λ),
  );
}

/** Great-circle arc raised slightly above the sphere surface. */
function arcPoints(a: THREE.Vector3, b: THREE.Vector3, segments = 48, lift = 0.12): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  const qa = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1), a.clone().normalize());
  const qb = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1), b.clone().normalize());
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const q = new THREE.Quaternion().slerpQuaternions(qa, qb, t);
    const dir = new THREE.Vector3(0, 0, 1).applyQuaternion(q);
    // slight parabolic lift at midpoint
    const liftFactor = Math.sin(t * Math.PI) * lift;
    pts.push(dir.multiplyScalar(R + liftFactor));
  }
  return pts;
}

// ─── Cities ───────────────────────────────────────────────────────────
const CITIES = [
  // Morocco
  { id: "casa",      label: "Casablanca",  lat: 33.57,  lon: -7.59,  morocco: true },
  { id: "tanger",    label: "Tanger",      lat: 35.76,  lon: -5.80,  morocco: true },
  { id: "rabat",     label: "Rabat",       lat: 34.02,  lon: -6.85,  morocco: true },
  { id: "marrakech", label: "Marrakech",   lat: 31.63,  lon: -8.00,  morocco: true },
  // Europe
  { id: "paris",     label: "Paris",       lat: 48.85,  lon:  2.35,  morocco: false },
  { id: "marseille", label: "Marseille",   lat: 43.30,  lon:  5.37,  morocco: false },
  { id: "madrid",    label: "Madrid",      lat: 40.42,  lon: -3.70,  morocco: false },
  { id: "barcelona", label: "Barcelone",   lat: 41.39,  lon:  2.16,  morocco: false },
  { id: "brussels",  label: "Bruxelles",   lat: 50.85,  lon:  4.35,  morocco: false },
  { id: "amsterdam", label: "Amsterdam",   lat: 52.37,  lon:  4.90,  morocco: false },
];

// ─── Transport links ──────────────────────────────────────────────────
const LINKS: Array<[string, string]> = [
  ["casa",   "paris"],   ["casa",   "madrid"],  ["casa",   "marseille"],
  ["casa",   "brussels"],["casa",   "amsterdam"],
  ["tanger", "madrid"],  ["tanger", "marseille"],["tanger", "paris"],
  ["rabat",  "paris"],   ["marrakech","madrid"],
  ["paris",  "brussels"],["paris","amsterdam"],  ["marseille","barcelona"],
];

// ─── Graticule (lat/lon grid) ─────────────────────────────────────────
function Graticule() {
  const lines = useMemo(() => {
    const result: THREE.Vector3[][] = [];
    // latitude rings every 20°
    for (let lat = -80; lat <= 80; lat += 20) {
      const ring: THREE.Vector3[] = [];
      for (let lon = -180; lon <= 180; lon += 3) ring.push(geo(lat, lon, R * 1.001));
      result.push(ring);
    }
    // longitude meridians every 20°
    for (let lon = -180; lon < 180; lon += 20) {
      const mer: THREE.Vector3[] = [];
      for (let lat = -90; lat <= 90; lat += 3) mer.push(geo(lat, lon, R * 1.001));
      result.push(mer);
    }
    return result;
  }, []);

  return (
    <>
      {lines.map((pts, i) => (
        <Line key={i} points={pts} color="#c8dff5" lineWidth={0.3} transparent opacity={0.35} />
      ))}
    </>
  );
}

// ─── City node ────────────────────────────────────────────────────────
function CityNode({ city }: { city: typeof CITIES[0] }) {
  const ringRef = useRef<THREE.Mesh>(null!);
  const pos = useMemo(() => geo(city.lat, city.lon), []);
  const normal = pos.clone().normalize();

  useFrame(({ clock }) => {
    const s = 1 + 0.3 * Math.abs(Math.sin(clock.elapsedTime * 1.5 + city.lat));
    ringRef.current.scale.set(s, s, 1);
    (ringRef.current.material as THREE.MeshBasicMaterial).opacity =
      0.6 - 0.3 * Math.abs(Math.sin(clock.elapsedTime * 1.5 + city.lat));
  });

  // Orient the ring to lie tangent to the globe surface
  const up = new THREE.Vector3(0, 1, 0);
  const quaternion = new THREE.Quaternion().setFromUnitVectors(up, normal);

  const color = city.morocco ? "#e8820c" : "#1e3a5f";

  return (
    <group position={pos}>
      {/* Core dot */}
      <mesh>
        <sphereGeometry args={[0.028, 12, 12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1} />
      </mesh>
      {/* Pulse ring */}
      <mesh ref={ringRef} quaternion={quaternion}>
        <ringGeometry args={[0.038, 0.052, 24]} />
        <meshBasicMaterial color={color} transparent opacity={0.5} side={THREE.DoubleSide} />
      </mesh>
      {/* Label */}
      <Html distanceFactor={6} style={{ pointerEvents: "none" }}>
        <div style={{
          background: "rgba(255,255,255,0.96)",
          border: `1.5px solid ${color}`,
          borderRadius: 5,
          padding: "1px 6px",
          fontSize: 8.5,
          fontWeight: 700,
          color: "#0f2040",
          whiteSpace: "nowrap",
          boxShadow: "0 1px 6px rgba(0,0,0,0.14)",
          transform: "translate(-50%,-160%)",
          fontFamily: "Inter, sans-serif",
        }}>{city.label}</div>
      </Html>
    </group>
  );
}

// ─── Shipping arc with travelling dot ────────────────────────────────
function ShippingRoute({ from, to, delay = 0 }: {
  from: typeof CITIES[0]; to: typeof CITIES[0]; delay?: number;
}) {
  const dotRef = useRef<THREE.Mesh>(null!);
  const t = useRef(delay);
  const speed = 0.22 + Math.random() * 0.15;

  const posA = useMemo(() => geo(from.lat, from.lon), []);
  const posB = useMemo(() => geo(to.lat,   to.lon),   []);
  const pts   = useMemo(() => arcPoints(posA, posB),  []);

  useFrame((_, delta) => {
    t.current = (t.current + delta * speed) % 1;
    const idx = Math.min(Math.floor(t.current * (pts.length - 1)), pts.length - 2);
    dotRef.current.position.copy(pts[idx]);
  });

  return (
    <>
      <Line points={pts} color="#e8820c" lineWidth={1.2} transparent opacity={0.35} />
      <mesh ref={dotRef}>
        <sphereGeometry args={[0.022, 8, 8]} />
        <meshBasicMaterial color="#e8820c" />
      </mesh>
    </>
  );
}

// ─── Globe sphere ─────────────────────────────────────────────────────
function GlobeSphere() {
  const meshRef = useRef<THREE.Mesh>(null!);
  // Slow idle drift — very gentle, OrbitControls handles main rotation
  useFrame(() => { meshRef.current.rotation.y += 0.0008; });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[R, 72, 72]} />
      <meshPhongMaterial
        color="#0d2444"
        emissive="#071526"
        emissiveIntensity={0.5}
        shininess={30}
        specular={new THREE.Color("#2a6090")}
        transparent
        opacity={1}
      />
    </mesh>
  );
}

// ─── Globe group (all geographic elements share the same rotation) ────
function GlobeGroup() {
  const groupRef = useRef<THREE.Group>(null!);
  useFrame(() => { groupRef.current.rotation.y += 0.0008; });

  const cityMap = useMemo(() =>
    Object.fromEntries(CITIES.map(c => [c.id, c])), []);

  return (
    <group ref={groupRef}>
      <Graticule />
      {CITIES.map(c => <CityNode key={c.id} city={c} />)}
      {LINKS.map(([a, b], i) => (
        <ShippingRoute key={i} from={cityMap[a]} to={cityMap[b]} delay={i / LINKS.length} />
      ))}
    </group>
  );
}

// ─── Full 3D Scene ────────────────────────────────────────────────────
function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 5]} intensity={1.8} color="#ffffff" />
      <pointLight position={[-3, -2, -3]} intensity={0.6} color="#3b82f6" />
      <Stars radius={60} depth={40} count={1200} factor={2.5} saturation={0} fade speed={0.3} />

      {/* Static sphere — does NOT rotate with group */}
      <GlobeSphere />

      {/* All geographic elements rotate together */}
      <GlobeGroup />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={false}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI * 3 / 4}
      />
    </>
  );
}

// ─── Animated Counter ─────────────────────────────────────────────────
function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null!);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (2000 / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <div ref={ref}>{count.toLocaleString()}{suffix}</div>;
}

// ─── Tracking steps ───────────────────────────────────────────────────
const trackingSteps = [
  { label: "Colis enregistré",    time: "12 mai · 09:00", city: "Casablanca",        done: true },
  { label: "En dépôt",           time: "12 mai · 14:30", city: "Casablanca",        done: true },
  { label: "Chargé en camion",   time: "13 mai · 07:00", city: "Tanger",            done: true },
  { label: "En route",           time: "13 mai · 11:00", city: "Frontière Espagne", done: true },
  { label: "Arrivé en France",   time: "14 mai · 16:00", city: "Paris",             done: false },
  { label: "En livraison",       time: "—",              city: "—",                 done: false },
];

const agencies = [
  { name: "TransMaroc Express", city: "Casablanca", country: "Maroc",  dest: "France · Espagne",   score: 4.9, services: ["Colis", "Express", "Fragile"] },
  { name: "EuroFret Maghreb",   city: "Paris",      country: "France", dest: "Maroc · Belgique",   score: 4.7, services: ["Palettes", "B2B", "Déménagement"] },
  { name: "Atlas Cargo Intl",   city: "Tanger",     country: "Maroc",  dest: "Espagne · Pays-Bas", score: 4.8, services: ["Colis", "E-commerce", "Express"] },
];

// ─── Main component ───────────────────────────────────────────────────
export function LandingPage() {
  const [mobileOpen, setMobileOpen]     = useState(false);
  const [trackingVal, setTrackingVal]   = useState("");
  const [trackingShown, setTracking]    = useState(false);
  const [activeTab, setActiveTab]       = useState<"track" | "find">("track");

  const { scrollY } = useScroll();
  const navShadow = useTransform(scrollY, [0, 60], [0, 1]);

  return (
    <div className="min-h-screen bg-white text-[#0f2040] overflow-x-hidden font-['Inter']">

      {/* ── NAV ── */}
      <motion.nav
        style={{ boxShadow: navShadow.get() > 0.1 ? "0 1px 24px rgba(0,0,0,0.08)" : "none" }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100"
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#e8820c] rounded-lg flex items-center justify-center shadow-sm">
              <Truck className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-[#0f2040]">Cargo<span className="text-[#e8820c]">Trust</span></span>
          </div>

          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-500">
            {["Trouver une agence", "Suivi colis", "Pour les agences", "Contact"].map(l => (
              <a key={l} href="#" className="hover:text-[#0f2040] transition-colors">{l}</a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button className="text-sm font-medium text-slate-500 hover:text-[#0f2040] transition-colors px-4 py-2">Connexion</button>
            <button className="bg-[#e8820c] text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:bg-[#d4720a] transition-colors shadow-sm">
              Demander une démo
            </button>
          </div>

          <button className="md:hidden text-slate-500" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-white via-[#f0f5fb] to-[#e0ecf7] overflow-hidden">
        {/* Faint grid pattern */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: "linear-gradient(#c3d8ed 1px, transparent 1px), linear-gradient(90deg, #c3d8ed 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* 3D Canvas — right side */}
        <div className="absolute right-0 top-0 bottom-0 w-1/2 z-0">
          <Canvas
            camera={{ position: [0, 2.2, 5], fov: 40 }}
            gl={{ alpha: true, antialias: true }}
            style={{ background: "transparent" }}
          >
            <Suspense fallback={null}>
              <Scene />
            </Suspense>
          </Canvas>
        </div>

        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#e0ecf7] to-transparent z-10" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-10" />

        {/* Hero text — left side */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 pt-24 pb-20 w-full">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <div className="inline-flex items-center gap-2 bg-[#e8820c]/10 border border-[#e8820c]/25 text-[#e8820c] rounded-full px-4 py-1.5 text-sm font-semibold mb-6">
                <div className="w-1.5 h-1.5 bg-[#e8820c] rounded-full animate-pulse" />
                Transport international Maroc–Europe
              </div>

              <h1 className="text-5xl md:text-6xl font-extrabold leading-tight tracking-tight text-[#0f2040] mb-6">
                La plateforme qui <span className="text-[#e8820c]">connecte</span> les agences de transport
              </h1>

              <p className="text-lg text-slate-500 mb-8 leading-relaxed">
                CargoTrust digitalise le transport international entre le Maroc et l'Europe — tracking en temps réel, gestion des colis, collaboration B2B entre agences.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <button className="bg-[#e8820c] text-white font-bold px-8 py-4 rounded-xl hover:bg-[#d4720a] transition-all hover:shadow-lg hover:shadow-[#e8820c]/25 flex items-center gap-2 shadow-md">
                  Demander une démo gratuite <ArrowRight className="w-4 h-4" />
                </button>
                <button className="border-2 border-slate-200 text-[#0f2040] font-semibold px-8 py-4 rounded-xl hover:border-[#e8820c] hover:text-[#e8820c] transition-all flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  Suivre un colis
                </button>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap items-center gap-6">
                {[
                  { n: "500+",  l: "Agences actives" },
                  { n: "15",    l: "Pays couverts" },
                  { n: "50K+",  l: "Colis trackés/mois" },
                ].map(s => (
                  <div key={s.l} className="flex items-center gap-2">
                    <div className="text-xl font-extrabold text-[#e8820c]">{s.n}</div>
                    <div className="text-xs text-slate-400 leading-tight">{s.l}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll hint */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 text-slate-300"
        >
          <span className="text-xs uppercase tracking-widest">Défiler</span>
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </section>

      {/* ── WHAT WE DO ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-[#e8820c] text-sm font-bold uppercase tracking-widest">Ce que nous faisons</span>
            <h2 className="text-4xl font-extrabold mt-3 text-[#0f2040]">
              Un seul outil pour tout gérer
            </h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto">
              De la réception du colis à la livraison finale, CargoTrust centralise tout sur une plateforme conçue pour les agences de transport international.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Globe className="w-6 h-6" />,
                bg: "bg-blue-50",
                iconColor: "text-[#1e3a5f]",
                accent: "#1e3a5f",
                title: "Réseau d'agences vérifiées",
                desc: "Trouvez une agence de confiance en quelques secondes. Profils complets, badges de vérification, score de confiance et carte interactive.",
                tags: ["Maroc", "France", "Espagne", "Belgique"],
              },
              {
                icon: <Package className="w-6 h-6" />,
                bg: "bg-orange-50",
                iconColor: "text-[#e8820c]",
                accent: "#e8820c",
                title: "Tracking colis en temps réel",
                desc: "Un QR code unique par colis, une timeline claire accessible sans connexion. Du dépôt à la livraison, vos clients savent tout.",
                tags: ["QR Code", "Timeline", "Statut live"],
              },
              {
                icon: <Users className="w-6 h-6" />,
                bg: "bg-emerald-50",
                iconColor: "text-emerald-700",
                accent: "#059669",
                title: "Collaboration B2B entre agences",
                desc: "CargoShare Network permet de partager les capacités disponibles, de trouver des partenaires fiables et de mutualiser les trajets.",
                tags: ["CargoShare", "B2B", "Mutualisation"],
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`${card.bg} rounded-2xl p-8 border border-slate-100 hover:shadow-lg transition-all hover:-translate-y-1 cursor-default`}
              >
                <div className={`w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm ${card.iconColor}`}>
                  {card.icon}
                </div>
                <h3 className="text-lg font-bold text-[#0f2040] mb-3">{card.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-5">{card.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {card.tags.map(t => (
                    <span key={t} className="text-xs font-medium bg-white text-slate-500 border border-slate-200 rounded-full px-3 py-0.5">{t}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INTERACTIVE DEMO ── */}
      <section className="py-24 bg-[#f7fafd]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="text-[#e8820c] text-sm font-bold uppercase tracking-widest">Essayez maintenant</span>
            <h2 className="text-4xl font-extrabold mt-3 text-[#0f2040]">Tout accessible en un instant</h2>
          </motion.div>

          {/* Tab switcher */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
              {(["track", "find"] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                    activeTab === tab
                      ? "bg-[#0f2040] text-white shadow-sm"
                      : "text-slate-400 hover:text-slate-600"
                  }`}
                >
                  {tab === "track" ? <Package className="w-4 h-4" /> : <Search className="w-4 h-4" />}
                  {tab === "track" ? "Suivre un colis" : "Trouver une agence"}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "track" && (
              <motion.div
                key="track"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                className="max-w-xl mx-auto"
              >
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-8">
                  <div className="flex gap-3 mb-5">
                    <div className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 flex items-center gap-2">
                      <Package className="w-4 h-4 text-slate-300" />
                      <input
                        className="bg-transparent text-sm outline-none flex-1 placeholder-slate-300 text-[#0f2040]"
                        placeholder="Numéro de colis (ex: CT-2026-58392)"
                        value={trackingVal}
                        onChange={e => setTrackingVal(e.target.value)}
                      />
                    </div>
                    <button
                      onClick={() => setTracking(true)}
                      className="bg-[#e8820c] text-white px-5 py-3 rounded-xl font-semibold text-sm hover:bg-[#d4720a] transition-colors flex items-center gap-2 shadow-sm"
                    >
                      <Search className="w-4 h-4" />
                      Suivre
                    </button>
                  </div>

                  {!trackingShown && (
                    <button
                      onClick={() => { setTrackingVal("CT-2026-58392"); setTracking(true); }}
                      className="text-xs text-[#e8820c] hover:underline"
                    >
                      → Voir un exemple de suivi
                    </button>
                  )}

                  <AnimatePresence>
                    {trackingShown && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                        <div className="border-t border-slate-100 pt-6">
                          <div className="flex justify-between items-start mb-5">
                            <div>
                              <div className="text-xs text-slate-400 mb-0.5">Numéro de colis</div>
                              <div className="font-bold text-[#0f2040]">CT-2026-58392</div>
                            </div>
                            <span className="bg-[#e8820c]/10 text-[#e8820c] text-xs font-bold px-3 py-1 rounded-full">En route → Paris</span>
                          </div>

                          {/* Route bar */}
                          <div className="flex items-center gap-2 mb-7 text-sm">
                            <div className="flex items-center gap-1.5 font-semibold text-[#0f2040]">
                              <MapPin className="w-3.5 h-3.5 text-[#e8820c]" />Casablanca
                            </div>
                            <div className="flex-1 relative">
                              <div className="border-t-2 border-dashed border-slate-200" />
                              <div className="absolute -top-2.5 left-[65%] w-4 h-4 bg-[#e8820c] rounded-full border-2 border-white shadow-sm animate-pulse" />
                              <Truck className="absolute -top-2.5 left-[60%] w-3 h-3 text-[#e8820c]" style={{ marginLeft: -12 }} />
                            </div>
                            <div className="flex items-center gap-1.5 text-slate-400">
                              <MapPin className="w-3.5 h-3.5" />Paris
                            </div>
                          </div>

                          <div className="space-y-3.5">
                            {trackingSteps.map((s, i) => (
                              <div key={i} className="flex gap-3.5">
                                <div className="flex flex-col items-center">
                                  <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 border-2 ${
                                    s.done ? "bg-[#e8820c] border-[#e8820c]" : "bg-white border-slate-200"
                                  }`}>
                                    {s.done && <CheckCircle className="w-3 h-3 text-white" />}
                                  </div>
                                  {i < trackingSteps.length - 1 && (
                                    <div className={`w-0.5 flex-1 mt-1 ${s.done ? "bg-[#e8820c]/30" : "bg-slate-100"}`} style={{ minHeight: 16 }} />
                                  )}
                                </div>
                                <div className="pb-2">
                                  <div className={`text-sm font-semibold ${s.done ? "text-[#0f2040]" : "text-slate-300"}`}>{s.label}</div>
                                  <div className="text-xs text-slate-400 mt-0.5">{s.time} · {s.city}</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}

            {activeTab === "find" && (
              <motion.div
                key="find"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
              >
                <div className="max-w-3xl mx-auto mb-7">
                  <div className="bg-white border border-slate-200 rounded-2xl p-2 flex flex-wrap gap-2 shadow-sm">
                    <div className="flex-1 min-w-[130px] flex items-center gap-2 bg-slate-50 rounded-xl px-4 py-3">
                      <Globe className="w-4 h-4 text-slate-300" />
                      <select className="bg-transparent text-sm outline-none flex-1 text-slate-500">
                        <option value="">Pays</option>
                        {["Maroc", "France", "Espagne", "Belgique", "Pays-Bas"].map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="flex-1 min-w-[130px] flex items-center gap-2 bg-slate-50 rounded-xl px-4 py-3">
                      <MapPin className="w-4 h-4 text-slate-300" />
                      <input className="bg-transparent text-sm outline-none flex-1 placeholder-slate-300" placeholder="Ville" />
                    </div>
                    <div className="flex-1 min-w-[130px] flex items-center gap-2 bg-slate-50 rounded-xl px-4 py-3">
                      <Navigation className="w-4 h-4 text-slate-300" />
                      <select className="bg-transparent text-sm outline-none flex-1 text-slate-500">
                        <option value="">Destination</option>
                        {["Maroc → France", "France → Maroc", "Maroc → Espagne", "Espagne → Maroc"].map(d => <option key={d}>{d}</option>)}
                      </select>
                    </div>
                    <button className="bg-[#0f2040] text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-[#1e3a5f] transition-colors flex items-center gap-2 shadow-sm">
                      <Search className="w-4 h-4" />Rechercher
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
                  {agencies.map((ag, i) => (
                    <motion.div
                      key={ag.name}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.07 }}
                      className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-[#e8820c]/40 hover:shadow-md transition-all cursor-pointer group"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 bg-[#e8820c]/10 rounded-xl flex items-center justify-center">
                          <Truck className="w-5 h-5 text-[#e8820c]" />
                        </div>
                        <div className="flex items-center gap-1 text-xs text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded-full font-semibold">
                          <CheckCircle className="w-3 h-3" />Vérifiée
                        </div>
                      </div>
                      <h3 className="font-bold text-[#0f2040] mb-1 group-hover:text-[#e8820c] transition-colors">{ag.name}</h3>
                      <div className="text-xs text-slate-400 flex items-center gap-1 mb-1">
                        <MapPin className="w-3 h-3" />{ag.city}, {ag.country}
                      </div>
                      <div className="text-xs text-slate-400 flex items-center gap-1 mb-4">
                        <Navigation className="w-3 h-3" />{ag.dest}
                      </div>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {ag.services.map(s => (
                          <span key={s} className="text-xs bg-slate-50 text-slate-500 border border-slate-100 rounded-md px-2 py-0.5">{s}</span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-[#e8820c] text-[#e8820c]" />
                          <span className="text-sm font-bold text-[#0f2040]">{ag.score}</span>
                        </div>
                        <span className="text-xs text-[#e8820c] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 font-semibold">
                          Voir la fiche <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-16 bg-[#0f2040]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { target: 500,   suffix: "+",    label: "Agences actives" },
              { target: 15,    suffix: " pays", label: "Présence internationale" },
              { target: 50000, suffix: "+",    label: "Colis trackés / mois" },
              { target: 98,    suffix: "%",    label: "Satisfaction client" },
            ].map(s => (
              <div key={s.label}>
                <div className="text-4xl font-extrabold text-[#e8820c]">
                  <Counter target={s.target} suffix={s.suffix} />
                </div>
                <div className="text-sm text-slate-400 mt-1.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-[#e8820c] text-sm font-bold uppercase tracking-widest">Fonctionnalités</span>
            <h2 className="text-4xl font-extrabold mt-3 text-[#0f2040]">Tout ce dont vos agences ont besoin</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: <Package />, title: "Gestion des colis",       desc: "Créez, modifiez et suivez chaque colis avec un QR code unique généré automatiquement." },
              { icon: <Users />,   title: "Gestion des clients",     desc: "CRM intégré pour gérer vos clients, leur historique et leurs préférences de livraison." },
              { icon: <Shield />,  title: "Documents sécurisés",     desc: "Coffre digital pour stocker photos, preuves de livraison et documents douaniers." },
              { icon: <BarChart3 />, title: "Tableau de bord analytics", desc: "Statistiques en temps réel : revenus, performance des employés, taux de livraison." },
              { icon: <Zap />,     title: "Notifications auto",      desc: "SMS et e-mails envoyés automatiquement à chaque changement de statut du colis." },
              { icon: <TrendingUp />, title: "CargoShare Network",   desc: "Collaborez avec d'autres agences, partagez les capacités et maximisez vos trajets." },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="border border-slate-100 rounded-2xl p-6 hover:border-[#e8820c]/30 hover:shadow-md transition-all group bg-white"
              >
                <div className="w-10 h-10 bg-[#e8820c]/10 text-[#e8820c] rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#e8820c] group-hover:text-white transition-all">
                  {f.icon}
                </div>
                <h3 className="font-bold text-[#0f2040] mb-2">{f.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 bg-[#f7fafd]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#e8820c] text-sm font-bold uppercase tracking-widest">Comment ça marche</span>
            <h2 className="text-4xl font-extrabold mt-3 text-[#0f2040]">Opérationnel en 24h</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", icon: <Building2 />,    title: "Demandez une démo",    desc: "Remplissez le formulaire. Notre équipe vous contacte dans la journée." },
              { step: "02", icon: <PackageCheck />, title: "Créez votre profil",   desc: "Configurez vos destinations, vos services et vos tarifs en quelques clics." },
              { step: "03", icon: <Users />,        title: "Invitez votre équipe", desc: "Ajoutez vos employés avec les rôles appropriés : manager, réception, chauffeur." },
              { step: "04", icon: <TrendingUp />,   title: "Gérez et développez", desc: "Trackez vos colis, collaborez avec d'autres agences et analysez vos performances." },
            ].map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative text-center"
              >
                {i < 3 && (
                  <div className="hidden md:block absolute top-10 left-[calc(50%+40px)] right-[-50%] border-t-2 border-dashed border-slate-200" />
                )}
                <div className="w-20 h-20 bg-white border-2 border-slate-200 rounded-2xl flex items-center justify-center mx-auto mb-5 text-[#e8820c] shadow-sm">
                  {s.icon}
                </div>
                <div className="text-xs font-extrabold text-[#e8820c]/50 uppercase tracking-widest mb-2">{s.step}</div>
                <h3 className="font-bold text-[#0f2040] mb-2">{s.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#e8820c] text-sm font-bold uppercase tracking-widest">Abonnement</span>
            <h2 className="text-4xl font-extrabold mt-3 mb-8 text-[#0f2040]">Un tarif simple et transparent</h2>

            <div className="bg-gradient-to-br from-[#0f2040] to-[#1e3a5f] rounded-3xl p-10 text-white relative overflow-hidden shadow-xl">
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-[#e8820c]/10 rounded-full" />
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-white/5 rounded-full" />
              <div className="relative">
                <div className="text-sm text-[#e8820c] font-bold mb-2">Prix de lancement</div>
                <div className="text-7xl font-extrabold mb-1">500 <span className="text-3xl text-white/40">DH</span></div>
                <div className="text-white/50 mb-8">par mois · par agence</div>
                <div className="flex flex-wrap justify-center gap-4 mb-8">
                  {["Colis illimités", "5 utilisateurs inclus", "Support prioritaire", "CargoShare Network", "Analytics avancés"].map(f => (
                    <div key={f} className="flex items-center gap-2 text-sm text-white/70">
                      <CheckCircle className="w-4 h-4 text-[#e8820c]" />{f}
                    </div>
                  ))}
                </div>
                <button className="bg-[#e8820c] text-white font-bold px-10 py-4 rounded-xl hover:bg-[#d4720a] transition-all hover:shadow-lg hover:shadow-[#e8820c]/30 shadow-md">
                  Essai gratuit — 30 jours
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section className="py-24 bg-[#f7fafd]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-[#e8820c] text-sm font-bold uppercase tracking-widest">Contact</span>
              <h2 className="text-4xl font-extrabold mt-3 mb-5 text-[#0f2040]">Vous êtes une agence de transport ?</h2>
              <p className="text-slate-500 mb-8 leading-relaxed">
                Rejoignez les premières agences qui digitalisent leur activité avec CargoTrust. Notre équipe vous accompagne dans l'onboarding et la configuration.
              </p>
              <div className="space-y-4">
                {[
                  { icon: <Phone className="w-4 h-4" />, t: "+212 (0) 6 XX XX XX XX" },
                  { icon: <Mail className="w-4 h-4" />,  t: "contact@cargotrust.ma" },
                  { icon: <Clock className="w-4 h-4" />, t: "Réponse sous 24h" },
                ].map(c => (
                  <div key={c.t} className="flex items-center gap-3 text-slate-500">
                    <div className="w-9 h-9 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-[#e8820c] shadow-sm">
                      {c.icon}
                    </div>
                    {c.t}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
                <h3 className="font-bold text-[#0f2040] mb-6">Demander une démo gratuite</h3>
                <div className="space-y-4">
                  {[
                    { label: "Nom de l'agence",     ph: "Ex: TransMaroc Express" },
                    { label: "Votre nom",           ph: "Ex: Ahmed Benali" },
                    { label: "Email professionnel", ph: "ahmed@transmaroc.com" },
                    { label: "Pays",               ph: "Maroc / France / Espagne..." },
                  ].map(f => (
                    <div key={f.label}>
                      <label className="text-xs text-slate-400 mb-1.5 block font-medium">{f.label}</label>
                      <input
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none placeholder-slate-300 focus:border-[#e8820c]/50 focus:bg-white transition-all text-[#0f2040]"
                        placeholder={f.ph}
                      />
                    </div>
                  ))}
                  <button className="w-full bg-[#e8820c] text-white font-bold py-4 rounded-xl hover:bg-[#d4720a] transition-all flex items-center justify-center gap-2 shadow-sm">
                    <Send className="w-4 h-4" />Envoyer la demande
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-slate-100 py-10 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-[#e8820c] rounded-lg flex items-center justify-center">
                <Truck className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-lg font-extrabold text-[#0f2040]">Cargo<span className="text-[#e8820c]">Trust</span></span>
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-400">
              {["Trouver une agence", "Suivi colis", "Pour les agences", "Confidentialité", "Contact"].map(l => (
                <a key={l} href="#" className="hover:text-slate-600 transition-colors">{l}</a>
              ))}
            </div>
            <div className="text-xs text-slate-300">© 2026 CargoTrust. Tous droits réservés.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
