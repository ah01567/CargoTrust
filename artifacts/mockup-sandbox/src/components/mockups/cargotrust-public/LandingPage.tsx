import { useRef, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Line, Html } from "@react-three/drei";
import { motion, AnimatePresence, useScroll, useTransform, useInView } from "framer-motion";
import * as THREE from "three";
import {
  Search, Package, MapPin, ArrowRight, Globe, Shield, Zap,
  TrendingUp, Users, CheckCircle, ChevronDown, Truck, Box,
  Phone, Mail, Star, Clock, BarChart3, Menu, X, Send,
  Navigation, Building2, PackageCheck, Plane
} from "lucide-react";

// ─── Color palette (light mode, logistics) ────────────────────────────
// bg: white / #f0f5fb   text: #0f2040 (deep navy)   accent: #e8820c (amber-orange)

// ─── City data for 3D scene ───────────────────────────────────────────
const CITIES = [
  { name: "Casablanca", pos: [-1.5, -0.8, 0] as [number, number, number], color: "#e8820c" },
  { name: "Tanger",     pos: [-1.3, -0.5, 0] as [number, number, number], color: "#e8820c" },
  { name: "Paris",      pos: [ 0.0,  0.9, 0] as [number, number, number], color: "#1e3a5f" },
  { name: "Madrid",     pos: [-0.8,  0.3, 0] as [number, number, number], color: "#1e3a5f" },
  { name: "Brussels",   pos: [ 0.4,  1.0, 0] as [number, number, number], color: "#1e3a5f" },
  { name: "Amsterdam",  pos: [ 0.6,  1.2, 0] as [number, number, number], color: "#1e3a5f" },
  { name: "Barcelona",  pos: [-0.4,  0.5, 0] as [number, number, number], color: "#1e3a5f" },
];

const ROUTES: Array<[number, number]> = [
  [0, 2], [0, 3], [0, 4], [0, 6],
  [1, 3], [1, 2], [1, 6],
  [2, 4], [3, 6],
];

// ─── Cargo box that flies along a bezier route ────────────────────────
function CargoParticle({ from, to, offset = 0 }: { from: [number,number,number]; to: [number,number,number]; offset?: number }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const t = useRef(offset);
  const speed = 0.18 + Math.random() * 0.12;

  const mid: [number,number,number] = [
    (from[0] + to[0]) / 2,
    (from[1] + to[1]) / 2,
    1.4 + Math.random() * 0.6,
  ];

  useFrame((_, delta) => {
    t.current = (t.current + delta * speed) % 1;
    const s = t.current;
    meshRef.current.position.set(
      (1-s)*(1-s)*from[0] + 2*(1-s)*s*mid[0] + s*s*to[0],
      (1-s)*(1-s)*from[1] + 2*(1-s)*s*mid[1] + s*s*to[1],
      (1-s)*(1-s)*from[2] + 2*(1-s)*s*mid[2] + s*s*to[2],
    );
    meshRef.current.rotation.y += delta * 2;
  });

  const linePoints = [];
  for (let i = 0; i <= 32; i++) {
    const s = i / 32;
    linePoints.push(new THREE.Vector3(
      (1-s)*(1-s)*from[0] + 2*(1-s)*s*mid[0] + s*s*to[0],
      (1-s)*(1-s)*from[1] + 2*(1-s)*s*mid[1] + s*s*to[1],
      (1-s)*(1-s)*from[2] + 2*(1-s)*s*mid[2] + s*s*to[2],
    ));
  }

  return (
    <>
      <Line points={linePoints} color="#e8820c" lineWidth={0.8} transparent opacity={0.18} />
      <mesh ref={meshRef}>
        <boxGeometry args={[0.08, 0.06, 0.06]} />
        <meshStandardMaterial color="#e8820c" metalness={0.3} roughness={0.5} />
      </mesh>
    </>
  );
}

// ─── City node (glowing dot + label) ─────────────────────────────────
function CityNode({ pos, name, color }: { pos: [number,number,number]; name: string; color: string }) {
  const ringRef = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    const s = 1 + 0.2 * Math.sin(clock.elapsedTime * 2 + pos[0]);
    ringRef.current.scale.set(s, s, s);
    (ringRef.current.material as THREE.MeshBasicMaterial).opacity = 0.5 - 0.2 * Math.sin(clock.elapsedTime * 2 + pos[0]);
  });

  return (
    <group position={pos}>
      <mesh>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} />
      </mesh>
      <mesh ref={ringRef}>
        <ringGeometry args={[0.10, 0.14, 24]} />
        <meshBasicMaterial color={color} transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>
      <Html distanceFactor={5} style={{ pointerEvents: "none" }}>
        <div style={{
          background: "white",
          border: `1.5px solid ${color}`,
          borderRadius: 6,
          padding: "2px 7px",
          fontSize: 9,
          fontWeight: 700,
          color: "#0f2040",
          whiteSpace: "nowrap",
          boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
          transform: "translate(-50%, -140%)",
        }}>{name}</div>
      </Html>
    </group>
  );
}

// ─── Ground map plane ─────────────────────────────────────────────────
function MapPlane() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, 0]} receiveShadow>
      <planeGeometry args={[8, 8, 32, 32]} />
      <meshStandardMaterial color="#dceaf8" metalness={0} roughness={1} transparent opacity={0.5} />
    </mesh>
  );
}

// ─── Grid lines on ground ─────────────────────────────────────────────
function GridLines() {
  const lines = [];
  for (let i = -3; i <= 3; i++) {
    lines.push(
      <Line key={`h${i}`} points={[[-3.5, -1.19, i * 0.6], [3.5, -1.19, i * 0.6]]} color="#90b4d0" lineWidth={0.3} transparent opacity={0.3} />,
      <Line key={`v${i}`} points={[[i * 0.9, -1.19, -3.5], [i * 0.9, -1.19, 3.5]]} color="#90b4d0" lineWidth={0.3} transparent opacity={0.3} />
    );
  }
  return <>{lines}</>;
}

// ─── Big Truck (simplified geometry) ─────────────────────────────────
function TruckModel() {
  const groupRef = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    groupRef.current.position.y = -0.6 + Math.sin(clock.elapsedTime * 0.8) * 0.05;
    groupRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.3) * 0.08;
  });
  return (
    <group ref={groupRef} position={[1.8, -0.6, 0.2]} scale={0.55}>
      {/* Cab */}
      <mesh position={[0.55, 0.25, 0]}>
        <boxGeometry args={[0.7, 0.7, 0.6]} />
        <meshStandardMaterial color="#1e3a5f" metalness={0.5} roughness={0.4} />
      </mesh>
      {/* Windshield */}
      <mesh position={[0.92, 0.38, 0]}>
        <boxGeometry args={[0.04, 0.35, 0.45]} />
        <meshStandardMaterial color="#89bfe8" transparent opacity={0.7} />
      </mesh>
      {/* Cargo box */}
      <mesh position={[-0.45, 0.28, 0]}>
        <boxGeometry args={[1.4, 0.65, 0.6]} />
        <meshStandardMaterial color="#e8820c" metalness={0.2} roughness={0.6} />
      </mesh>
      {/* Cargo logo stripe */}
      <mesh position={[-0.45, 0.30, 0.302]}>
        <boxGeometry args={[1.2, 0.15, 0.01]} />
        <meshStandardMaterial color="white" />
      </mesh>
      {/* Wheels */}
      {([[-0.7, -0.12], [0.2, -0.12], [0.65, -0.12]] as [number,number][]).map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0.34]} rotation={[Math.PI/2, 0, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 0.12, 16]} />
          <meshStandardMaterial color="#1a1a2e" metalness={0.1} roughness={0.9} />
        </mesh>
      ))}
      {([[-0.7, -0.12], [0.2, -0.12], [0.65, -0.12]] as [number,number][]).map(([x, y], i) => (
        <mesh key={`l${i}`} position={[x, y, -0.34]} rotation={[Math.PI/2, 0, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 0.12, 16]} />
          <meshStandardMaterial color="#1a1a2e" metalness={0.1} roughness={0.9} />
        </mesh>
      ))}
      {/* Axles */}
      {([-0.7, 0.2, 0.65]).map((x, i) => (
        <mesh key={`a${i}`} position={[x, -0.12, 0]} rotation={[Math.PI/2, 0, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.8, 8]} />
          <meshStandardMaterial color="#555" />
        </mesh>
      ))}
    </group>
  );
}

// ─── Full 3D Scene ────────────────────────────────────────────────────
function Scene() {
  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[4, 6, 3]} intensity={2} castShadow />
      <directionalLight position={[-3, 2, -2]} intensity={0.5} color="#c8dff0" />
      <pointLight position={[0, 3, 1]} intensity={0.8} color="#e8820c" />

      <MapPlane />
      <GridLines />
      <TruckModel />

      {CITIES.map(c => (
        <CityNode key={c.name} pos={c.pos} name={c.name} color={c.color} />
      ))}

      {ROUTES.map(([a, b], i) => (
        <CargoParticle
          key={i}
          from={CITIES[a].pos}
          to={CITIES[b].pos}
          offset={i / ROUTES.length}
        />
      ))}

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.5}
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
