import { useRef, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial, Float, Stars, OrbitControls, Line } from "@react-three/drei";
import { motion, AnimatePresence, useScroll, useTransform, useInView } from "framer-motion";
import * as THREE from "three";
import {
  Search, Package, MapPin, ArrowRight, Globe, Shield, Zap,
  TrendingUp, Users, CheckCircle, ChevronDown, Truck, Box,
  Phone, Mail, Star, Clock, BarChart3, Menu, X, Send,
  Navigation, Building2, PackageCheck
} from "lucide-react";

// ─── 3D Globe Component ─────────────────────────────────────────────
function GlobeParticles() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const particlesRef = useRef<THREE.Points>(null!);

  useFrame((state) => {
    meshRef.current.rotation.y += 0.003;
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.001;
    }
  });

  const particlePositions = (() => {
    const positions: number[] = [];
    for (let i = 0; i < 2000; i++) {
      const phi = Math.acos(-1 + (2 * i) / 2000);
      const theta = Math.sqrt(2000 * Math.PI) * phi;
      const r = 1.35 + Math.random() * 0.15;
      positions.push(
        r * Math.cos(theta) * Math.sin(phi),
        r * Math.sin(theta) * Math.sin(phi),
        r * Math.cos(phi)
      );
    }
    return new Float32Array(positions);
  })();

  return (
    <>
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.2, 64, 64]} />
        <MeshDistortMaterial
          color="#1e3a5f"
          emissive="#0f2a4a"
          emissiveIntensity={0.4}
          distort={0.15}
          speed={1.5}
          roughness={0.3}
          metalness={0.8}
          wireframe={false}
        />
      </mesh>
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#f59e0b" size={0.012} sizeAttenuation transparent opacity={0.8} />
      </points>
    </>
  );
}

function FloatingRoute({ from, to }: { from: [number, number, number]; to: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null!);
  const t = useRef(0);
  const speed = useRef(0.3 + Math.random() * 0.4);

  const midPoint: [number, number, number] = [
    (from[0] + to[0]) / 2 + (Math.random() - 0.5) * 0.6,
    (from[1] + to[1]) / 2 + 0.5,
    (from[2] + to[2]) / 2 + (Math.random() - 0.5) * 0.6,
  ];

  const points = [];
  for (let i = 0; i <= 30; i++) {
    const s = i / 30;
    points.push(
      new THREE.Vector3(
        (1 - s) * (1 - s) * from[0] + 2 * (1 - s) * s * midPoint[0] + s * s * to[0],
        (1 - s) * (1 - s) * from[1] + 2 * (1 - s) * s * midPoint[1] + s * s * to[1],
        (1 - s) * (1 - s) * from[2] + 2 * (1 - s) * s * midPoint[2] + s * s * to[2]
      )
    );
  }

  useFrame((_, delta) => {
    t.current = (t.current + delta * speed.current) % 1;
    const idx = Math.floor(t.current * 30);
    const p = points[Math.min(idx, 29)];
    if (ref.current) {
      ref.current.position.set(p.x, p.y, p.z);
    }
  });

  return (
    <>
      <Line points={points} color="#f59e0b" lineWidth={0.5} transparent opacity={0.3} />
      <mesh ref={ref}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshBasicMaterial color="#f59e0b" />
      </mesh>
    </>
  );
}

function Scene() {
  const routes: Array<[[number,number,number],[number,number,number]]> = [
    [[-0.6, 0.8, 0.8], [0.9, 0.2, 0.5]],
    [[0.8, 0.6, 0.6], [-0.5, 0.3, 0.9]],
    [[-0.8, -0.2, 0.7], [0.4, 0.9, 0.4]],
    [[0.5, -0.8, 0.6], [-0.8, 0.5, 0.6]],
    [[-0.3, 0.95, 0.5], [0.95, -0.2, 0.3]],
  ];

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[3, 3, 3]} intensity={2} color="#f59e0b" />
      <pointLight position={[-3, -2, -2]} intensity={1} color="#3b82f6" />
      <Stars radius={50} depth={30} count={1500} factor={3} saturation={0} fade speed={0.5} />
      <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
        <GlobeParticles />
        {routes.map((r, i) => (
          <FloatingRoute key={i} from={r[0]} to={r[1]} />
        ))}
      </Float>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.4} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI * 2 / 3} />
    </>
  );
}

// ─── Animated Counter ────────────────────────────────────────────────
function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null!);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <div ref={ref} className="text-5xl font-bold text-amber-400">{count.toLocaleString()}{suffix}</div>;
}

// ─── Tracking Timeline ───────────────────────────────────────────────
const trackingStatuses = [
  { label: "Colis enregistré", time: "12 mai, 09:00", city: "Casablanca", done: true },
  { label: "En dépôt", time: "12 mai, 14:30", city: "Casablanca", done: true },
  { label: "Chargé en camion", time: "13 mai, 07:00", city: "Tanger", done: true },
  { label: "En route", time: "13 mai, 11:00", city: "Frontière Espagne", done: true },
  { label: "Arrivé en France", time: "14 mai, 16:00", city: "Paris", done: false },
  { label: "En livraison", time: "—", city: "—", done: false },
];

// ─── Main Landing Page ───────────────────────────────────────────────
export function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [trackingInput, setTrackingInput] = useState("");
  const [trackingShown, setTrackingShown] = useState(false);
  const [searchCountry, setSearchCountry] = useState("");
  const [searchCity, setSearchCity] = useState("");
  const [activeTab, setActiveTab] = useState<"track" | "find">("track");

  const { scrollY } = useScroll();
  const navBg = useTransform(scrollY, [0, 80], ["rgba(3,7,18,0)", "rgba(3,7,18,0.95)"]);

  const heroRef = useRef<HTMLDivElement>(null!);
  const featuresRef = useRef<HTMLDivElement>(null!);
  const featuresInView = useInView(featuresRef, { once: true, margin: "-100px" });

  const agencies = [
    { name: "TransMaroc Express", city: "Casablanca", country: "Maroc", dest: "France, Espagne", score: 4.9, verified: true, services: ["Colis", "Express", "Fragile"] },
    { name: "EuroFret Maghreb", city: "Paris", country: "France", dest: "Maroc, Belgique", score: 4.7, verified: true, services: ["Palettes", "B2B", "Déménagement"] },
    { name: "Atlas Cargo Intl", city: "Tanger", country: "Maroc", dest: "Espagne, Pays-Bas", score: 4.8, verified: true, services: ["Colis", "E-commerce", "Express"] },
  ];

  return (
    <div className="min-h-screen bg-[#030712] text-white overflow-x-hidden font-['Inter']">

      {/* ── NAV ── */}
      <motion.nav
        style={{ backgroundColor: navBg }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center">
              <Truck className="w-4 h-4 text-black" />
            </div>
            <span className="text-xl font-bold tracking-tight">Cargo<span className="text-amber-400">Trust</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-white/70">
            <a href="#" className="hover:text-white transition-colors">Trouver une agence</a>
            <a href="#" className="hover:text-white transition-colors">Suivi colis</a>
            <a href="#" className="hover:text-white transition-colors">Pour les agences</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <button className="text-sm text-white/70 hover:text-white transition-colors px-4 py-2">Connexion</button>
            <button className="bg-amber-400 text-black text-sm font-semibold px-5 py-2 rounded-lg hover:bg-amber-300 transition-colors">
              Demander une démo
            </button>
          </div>
          <button className="md:hidden text-white/70" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
        {/* 3D Globe */}
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, 3.5], fov: 45 }}>
            <Suspense fallback={null}>
              <Scene />
            </Suspense>
          </Canvas>
        </div>

        {/* Dark gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#030712] via-[#030712]/80 to-transparent z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#030712] to-transparent z-10" />

        {/* Hero content */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 pt-24 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/20 rounded-full px-4 py-1.5 mb-6">
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
              <span className="text-amber-400 text-sm font-medium">Plateforme SaaS pour le transport international</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight mb-6">
              Le réseau digital du
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500"> transport international</span>
            </h1>

            <p className="text-lg text-white/60 mb-8 leading-relaxed">
              CargoTrust connecte les agences de transport Maroc–Europe sur une seule plateforme. Tracking en temps réel, gestion des colis, collaboration entre agences.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-amber-400 text-black font-bold px-8 py-4 rounded-xl hover:bg-amber-300 transition-all hover:scale-105 flex items-center gap-2">
                Demander une démo gratuite
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="border border-white/20 text-white px-8 py-4 rounded-xl hover:bg-white/5 transition-all flex items-center gap-2">
                <Package className="w-4 h-4" />
                Suivre un colis
              </button>
            </div>

            {/* Quick stats */}
            <div className="flex flex-wrap gap-8 mt-12">
              {[
                { n: "500+", label: "Agences connectées" },
                { n: "15", label: "Pays couverts" },
                { n: "99.9%", label: "Disponibilité" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-bold text-amber-400">{s.n}</div>
                  <div className="text-sm text-white/50 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white/30 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest">Découvrir</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </section>

      {/* ── WHAT WE DO (instant clarity) ── */}
      <section className="py-24 bg-[#030712]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-amber-400 text-sm font-semibold uppercase tracking-widest">Ce que nous faisons</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
              Un seul outil pour tout le transport<br />
              <span className="text-white/40">Maroc ↔ Europe</span>
            </h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto">
              Nous digitalisons le secteur du transport international en donnant aux agences une infrastructure complète — et aux clients une visibilité totale sur leurs colis.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Globe className="w-6 h-6" />,
                color: "from-blue-500/20 to-blue-600/5",
                border: "border-blue-500/20",
                iconBg: "bg-blue-500/20 text-blue-400",
                title: "Réseau d'agences vérifiées",
                desc: "Trouvez une agence de confiance par pays, ville ou destination. Profils complets, badges de vérification et score de confiance.",
                tags: ["Maroc", "France", "Espagne", "Belgique"],
              },
              {
                icon: <Package className="w-6 h-6" />,
                color: "from-amber-500/20 to-amber-600/5",
                border: "border-amber-500/20",
                iconBg: "bg-amber-500/20 text-amber-400",
                title: "Tracking colis en temps réel",
                desc: "Suivez chaque colis de Casablanca à Paris grâce à un QR code unique et une timeline claire — accessible sans connexion.",
                tags: ["QR Code", "Timeline", "Statut live"],
              },
              {
                icon: <Users className="w-6 h-6" />,
                color: "from-purple-500/20 to-purple-600/5",
                border: "border-purple-500/20",
                iconBg: "bg-purple-500/20 text-purple-400",
                title: "Collaboration B2B entre agences",
                desc: "CargoShare Network permet aux agences de partager leurs capacités disponibles et de collaborer pour optimiser chaque trajet.",
                tags: ["CargoShare", "B2B", "Mutualisation"],
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative bg-gradient-to-br ${card.color} border ${card.border} rounded-2xl p-8 hover:scale-[1.02] transition-transform cursor-default`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${card.iconBg}`}>
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{card.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-6">{card.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {card.tags.map(t => (
                    <span key={t} className="text-xs border border-white/10 text-white/40 rounded-full px-3 py-1">{t}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INTERACTIVE DEMO (Tracking + Agency Search) ── */}
      <section className="py-24 bg-[#050b18]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-amber-400 text-sm font-semibold uppercase tracking-widest">Essayez maintenant</span>
            <h2 className="text-4xl font-bold mt-4">Tout accessible en un instant</h2>
          </motion.div>

          {/* Tab Switcher */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-white/5 border border-white/10 rounded-xl p-1">
              {(["track", "find"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    activeTab === tab
                      ? "bg-amber-400 text-black"
                      : "text-white/50 hover:text-white"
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
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-2xl mx-auto"
              >
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                  <div className="flex gap-3 mb-6">
                    <div className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 flex items-center gap-3">
                      <Package className="w-4 h-4 text-white/30" />
                      <input
                        className="bg-transparent text-sm outline-none flex-1 placeholder-white/30"
                        placeholder="Entrez votre numéro de colis (ex: CT-2026-58392)"
                        value={trackingInput}
                        onChange={e => setTrackingInput(e.target.value)}
                      />
                    </div>
                    <button
                      onClick={() => setTrackingShown(true)}
                      className="bg-amber-400 text-black px-6 py-3 rounded-xl font-semibold text-sm hover:bg-amber-300 transition-colors flex items-center gap-2"
                    >
                      <Search className="w-4 h-4" />
                      Suivre
                    </button>
                  </div>

                  <AnimatePresence>
                    {trackingShown && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                      >
                        <div className="border-t border-white/10 pt-6">
                          <div className="flex items-start justify-between mb-6">
                            <div>
                              <div className="text-xs text-white/40 mb-1">Numéro de colis</div>
                              <div className="font-bold">CT-2026-58392</div>
                            </div>
                            <div className="text-right">
                              <div className="text-xs text-white/40 mb-1">Statut actuel</div>
                              <span className="bg-amber-400/20 text-amber-400 text-xs font-semibold px-3 py-1 rounded-full">En route → France</span>
                            </div>
                          </div>

                          {/* Route bar */}
                          <div className="flex items-center gap-2 mb-8 text-sm">
                            <div className="flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-amber-400" />
                              <span className="font-medium">Casablanca</span>
                            </div>
                            <div className="flex-1 border-t border-dashed border-white/20 relative">
                              <div className="absolute -top-2 left-[65%] w-4 h-4 bg-amber-400 rounded-full border-2 border-[#050b18] animate-pulse" />
                            </div>
                            <div className="flex items-center gap-1.5 text-white/40">
                              <MapPin className="w-3.5 h-3.5" />
                              <span>Paris</span>
                            </div>
                          </div>

                          {/* Timeline */}
                          <div className="space-y-4">
                            {trackingStatuses.map((s, i) => (
                              <div key={i} className="flex gap-4">
                                <div className="flex flex-col items-center">
                                  <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 mt-0.5 ${
                                    s.done
                                      ? "bg-amber-400 border-amber-400"
                                      : "bg-transparent border-white/20"
                                  }`}>
                                    {s.done && <CheckCircle className="w-3 h-3 text-black" />}
                                  </div>
                                  {i < trackingStatuses.length - 1 && (
                                    <div className={`w-0.5 flex-1 mt-1 ${s.done ? "bg-amber-400/40" : "bg-white/10"}`} style={{ minHeight: 20 }} />
                                  )}
                                </div>
                                <div className="pb-3">
                                  <div className={`text-sm font-medium ${s.done ? "text-white" : "text-white/30"}`}>{s.label}</div>
                                  <div className="text-xs text-white/30 mt-0.5">{s.time} · {s.city}</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {!trackingShown && (
                    <button
                      onClick={() => { setTrackingInput("CT-2026-58392"); setTrackingShown(true); }}
                      className="text-xs text-amber-400/60 hover:text-amber-400 transition-colors"
                    >
                      → Voir un exemple de suivi
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === "find" && (
              <motion.div
                key="find"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                {/* Search bar */}
                <div className="max-w-3xl mx-auto mb-8">
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-2 flex flex-wrap gap-2">
                    <div className="flex-1 min-w-[140px] flex items-center gap-2 bg-white/5 rounded-xl px-4 py-3">
                      <Globe className="w-4 h-4 text-white/30" />
                      <select
                        className="bg-transparent text-sm outline-none flex-1 text-white/70"
                        value={searchCountry}
                        onChange={e => setSearchCountry(e.target.value)}
                      >
                        <option value="">Pays</option>
                        <option>Maroc</option>
                        <option>France</option>
                        <option>Espagne</option>
                        <option>Belgique</option>
                        <option>Pays-Bas</option>
                      </select>
                    </div>
                    <div className="flex-1 min-w-[140px] flex items-center gap-2 bg-white/5 rounded-xl px-4 py-3">
                      <MapPin className="w-4 h-4 text-white/30" />
                      <input
                        className="bg-transparent text-sm outline-none flex-1 placeholder-white/30"
                        placeholder="Ville"
                        value={searchCity}
                        onChange={e => setSearchCity(e.target.value)}
                      />
                    </div>
                    <div className="flex-1 min-w-[140px] flex items-center gap-2 bg-white/5 rounded-xl px-4 py-3">
                      <Navigation className="w-4 h-4 text-white/30" />
                      <select className="bg-transparent text-sm outline-none flex-1 text-white/70">
                        <option value="">Destination</option>
                        <option>Maroc → France</option>
                        <option>France → Maroc</option>
                        <option>Maroc → Espagne</option>
                        <option>Espagne → Maroc</option>
                      </select>
                    </div>
                    <button className="bg-amber-400 text-black px-6 py-3 rounded-xl font-semibold text-sm hover:bg-amber-300 transition-colors flex items-center gap-2">
                      <Search className="w-4 h-4" />
                      Rechercher
                    </button>
                  </div>
                </div>

                {/* Agency cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
                  {agencies.map((ag, i) => (
                    <motion.div
                      key={ag.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-amber-400/30 hover:bg-white/8 transition-all cursor-pointer group"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-10 h-10 bg-gradient-to-br from-amber-400/20 to-orange-500/10 rounded-xl flex items-center justify-center">
                          <Building2 className="w-5 h-5 text-amber-400" />
                        </div>
                        {ag.verified && (
                          <div className="flex items-center gap-1 text-xs text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full">
                            <CheckCircle className="w-3 h-3" />
                            Vérifiée
                          </div>
                        )}
                      </div>
                      <h3 className="font-bold mb-1 group-hover:text-amber-400 transition-colors">{ag.name}</h3>
                      <div className="flex items-center gap-1.5 text-xs text-white/40 mb-3">
                        <MapPin className="w-3 h-3" />
                        {ag.city}, {ag.country}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-white/40 mb-4">
                        <Navigation className="w-3 h-3" />
                        {ag.dest}
                      </div>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {ag.services.map(s => (
                          <span key={s} className="text-xs bg-white/5 text-white/40 rounded-md px-2 py-0.5">{s}</span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-amber-400">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          <span className="text-sm font-bold">{ag.score}</span>
                        </div>
                        <button className="text-xs text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                          Voir la fiche <ArrowRight className="w-3 h-3" />
                        </button>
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
      <section className="py-20 border-y border-white/5 bg-[#030712]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { target: 500, suffix: "+", label: "Agences actives" },
              { target: 15, suffix: " pays", label: "Présence internationale" },
              { target: 50000, suffix: "+", label: "Colis trackés par mois" },
              { target: 98, suffix: "%", label: "Satisfaction client" },
            ].map((s) => (
              <div key={s.label}>
                <Counter target={s.target} suffix={s.suffix} />
                <div className="text-sm text-white/40 mt-2">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section ref={featuresRef} className="py-24 bg-[#030712]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-amber-400 text-sm font-semibold uppercase tracking-widest">Fonctionnalités</span>
            <h2 className="text-4xl font-bold mt-4">Tout ce dont vos agences ont besoin</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: <Package />, title: "Gestion des colis", desc: "Créez, modifiez et suivez chaque colis avec un QR code unique généré automatiquement." },
              { icon: <Users />, title: "Gestion des clients", desc: "CRM intégré pour gérer vos clients, leur historique et leurs préférences de livraison." },
              { icon: <Shield />, title: "Documents sécurisés", desc: "Coffre digital pour stocker photos, preuves de livraison et documents douaniers." },
              { icon: <BarChart3 />, title: "Tableau de bord analytics", desc: "Statistiques en temps réel : revenus, performance des employés, taux de livraison." },
              { icon: <Zap />, title: "Notifications automatiques", desc: "SMS et emails envoyés automatiquement aux clients à chaque changement de statut." },
              { icon: <TrendingUp />, title: "CargoShare Network", desc: "Collaborez avec d'autres agences, partagez les capacités et maximisez vos trajets." },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-2xl p-6 hover:border-amber-400/20 transition-all group"
              >
                <div className="w-10 h-10 bg-amber-400/10 rounded-xl flex items-center justify-center mb-4 text-amber-400 group-hover:bg-amber-400/20 transition-colors">
                  {f.icon}
                </div>
                <h3 className="font-bold mb-2">{f.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 bg-[#050b18]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-amber-400 text-sm font-semibold uppercase tracking-widest">Comment ça marche</span>
            <h2 className="text-4xl font-bold mt-4">Opérationnel en 24h</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", icon: <Building2 />, title: "Demandez une démo", desc: "Remplissez le formulaire. Notre équipe vous contacte dans la journée." },
              { step: "02", icon: <PackageCheck />, title: "Créez votre profil", desc: "Configurez votre agence, vos destinations, vos services et vos tarifs." },
              { step: "03", icon: <Users />, title: "Invitez votre équipe", desc: "Ajoutez vos employés avec les rôles appropriés : manager, réception, chauffeur." },
              { step: "04", icon: <TrendingUp />, title: "Gérez et développez", desc: "Trackez vos colis, collaborez avec d'autres agences et analysez vos performances." },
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
                  <div className="hidden md:block absolute top-10 left-[calc(50%+30px)] right-[-50%] border-t border-dashed border-white/10" />
                )}
                <div className="w-20 h-20 bg-gradient-to-br from-amber-400/20 to-orange-500/10 border border-amber-400/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-amber-400">
                  {s.icon}
                </div>
                <div className="text-xs text-amber-400/50 font-bold uppercase tracking-widest mb-2">{s.step}</div>
                <h3 className="font-bold mb-3">{s.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING TEASER ── */}
      <section className="py-24 bg-[#030712]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-amber-400 text-sm font-semibold uppercase tracking-widest">Abonnement</span>
            <h2 className="text-4xl font-bold mt-4 mb-6">Un tarif simple et transparent</h2>

            <div className="bg-gradient-to-br from-amber-400/10 to-orange-500/5 border border-amber-400/20 rounded-3xl p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-amber-400/10 rounded-full w-64 h-64 -translate-y-1/2 translate-x-1/2" />
              <div className="relative">
                <div className="text-sm text-amber-400/70 mb-2">Prix de lancement</div>
                <div className="text-7xl font-bold mb-1">500 <span className="text-3xl text-white/50">DH</span></div>
                <div className="text-white/40 mb-8">par mois / par agence</div>
                <div className="flex flex-wrap justify-center gap-4 mb-8">
                  {["Colis illimités", "5 utilisateurs inclus", "Support prioritaire", "CargoShare Network", "Analytics avancés"].map(f => (
                    <div key={f} className="flex items-center gap-2 text-sm text-white/60">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      {f}
                    </div>
                  ))}
                </div>
                <button className="bg-amber-400 text-black font-bold px-10 py-4 rounded-xl hover:bg-amber-300 transition-all hover:scale-105">
                  Commencer gratuitement — 30 jours
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA / CONTACT ── */}
      <section className="py-24 bg-[#050b18]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-amber-400 text-sm font-semibold uppercase tracking-widest">Contact</span>
              <h2 className="text-4xl font-bold mt-4 mb-6">Vous êtes une agence de transport ?</h2>
              <p className="text-white/50 mb-8 leading-relaxed">
                Rejoignez les premières agences qui digitalisent leur activité avec CargoTrust. Notre équipe vous accompagne dans l'onboarding et la configuration.
              </p>
              <div className="space-y-4">
                {[
                  { icon: <Phone className="w-4 h-4" />, text: "+212 (0) 6 XX XX XX XX" },
                  { icon: <Mail className="w-4 h-4" />, text: "contact@cargotrust.ma" },
                  { icon: <Clock className="w-4 h-4" />, text: "Réponse sous 24h" },
                ].map((c) => (
                  <div key={c.text} className="flex items-center gap-3 text-white/50">
                    <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center text-amber-400">
                      {c.icon}
                    </div>
                    {c.text}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                <h3 className="font-bold mb-6">Demander une démo gratuite</h3>
                <div className="space-y-4">
                  {[
                    { label: "Nom de l'agence", placeholder: "Ex: TransMaroc Express" },
                    { label: "Votre nom", placeholder: "Ex: Ahmed Benali" },
                    { label: "Email professionnel", placeholder: "ahmed@transmaroc.com" },
                    { label: "Pays", placeholder: "Maroc / France / Espagne..." },
                  ].map((f) => (
                    <div key={f.label}>
                      <label className="text-xs text-white/40 mb-1.5 block">{f.label}</label>
                      <input
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none placeholder-white/20 focus:border-amber-400/40 transition-colors"
                        placeholder={f.placeholder}
                      />
                    </div>
                  ))}
                  <button className="w-full bg-amber-400 text-black font-bold py-4 rounded-xl hover:bg-amber-300 transition-all flex items-center justify-center gap-2">
                    <Send className="w-4 h-4" />
                    Envoyer la demande
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/5 py-12 bg-[#030712]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-amber-400 rounded-lg flex items-center justify-center">
                <Truck className="w-3.5 h-3.5 text-black" />
              </div>
              <span className="text-lg font-bold">Cargo<span className="text-amber-400">Trust</span></span>
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-white/40">
              <a href="#" className="hover:text-white/70 transition-colors">Trouver une agence</a>
              <a href="#" className="hover:text-white/70 transition-colors">Suivi colis</a>
              <a href="#" className="hover:text-white/70 transition-colors">Pour les agences</a>
              <a href="#" className="hover:text-white/70 transition-colors">Confidentialité</a>
              <a href="#" className="hover:text-white/70 transition-colors">Contact</a>
            </div>
            <div className="text-xs text-white/20">© 2026 CargoTrust. Tous droits réservés.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
