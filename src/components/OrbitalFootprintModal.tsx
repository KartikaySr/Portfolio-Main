import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollLock } from '../hooks/smoothScroll';
import { useReducedMotionPref } from '../hooks/useMedia';
import { setMandyPersona, type MandyPersona } from './Mandy3DAvatar';
import { EASE } from './fx';

type OrbitalStation = {
  id: string;
  region: string;
  title: string;
  subtitle: string;
  lat: number;
  lon: number;
  altitudeKm: number;
  zoom: number;
  accent: string;
  persona: MandyPersona;
  image?: string;
  imageCaption?: string;
  highlights: string[];
  projectId?: string;
  riverChapter?: string;
};

const STATIONS: OrbitalStation[] = [
  {
    id: 'jaipur',
    region: 'Rajasthan · India',
    title: 'Jaipur — Engineering Base & Incubation',
    subtitle: 'B.Tech CSE (AI & ML) · Operations Lead · Rising Rajasthan Speaker',
    lat: 26.9124,
    lon: 75.7873,
    altitudeKm: 2.4,
    zoom: 2.55,
    accent: '#fbbf24',
    persona: 'jaipur',
    image: '/assets/story/rising-rajasthan.webp',
    imageCaption: 'Rising Rajasthan Global Investment Summit · Jaipur Podium',
    highlights: [
      'Operations Lead at JECRC University Incubation Centre supporting 1,500+ students across startup and technical programs.',
      'Presented innovation initiatives on stage at the Rising Rajasthan Summit and built core architecture prototypes (MindineersOS, GridForge-AI, AetherQ).',
      'Samatrix Data Analytics internship: built Python & Pandas validation pipelines across 10,000+ raw records.',
    ],
    projectId: 'gridforge',
    riverChapter: 'dominoes',
  },
  {
    id: 'iit-arc',
    region: 'Uttarakhand & Maharashtra · India',
    title: 'IIT Roorkee & IIT Bombay — National Honours',
    subtitle: 'BitByBit 48h Top 4 Finalist · E-Cell IIT Bombay NEC 2024 Winner',
    lat: 24.8,
    lon: 75.4,
    altitudeKm: 68,
    zoom: 1.95,
    accent: '#34d399',
    persona: 'jaipur',
    image: '/assets/story/iit-roorkee.webp',
    imageCaption: 'IIT Roorkee · BitByBit 48-Hour Hackathon Top 4 Recognition',
    highlights: [
      '1st Place Winner at E-Cell IIT Bombay National Entrepreneurship Challenge (NEC 2024).',
      'Top 4 Finalist out of national engineering teams at IIT Roorkee’s BitByBit 48-Hour Hackathon.',
      'Fieldwork conversations with founders & leaders including Amit Jain (CarDekho CEO) and Shantanu Naidu.',
    ],
    projectId: 'nexus',
    riverChapter: 'calendar',
  },
  {
    id: 'nairobi',
    region: 'East Africa · On-Site Operations',
    title: 'Nairobi, Kenya — Fracht Kenya Logistics',
    subtitle: 'Commercial Apprentice · Cross-Border Freight & Operations Audit',
    lat: -1.2921,
    lon: 36.8219,
    altitudeKm: 3.1,
    zoom: 2.35,
    accent: '#53e1d1',
    persona: 'core',
    image: '/assets/story/fracht-nairobi.webp',
    imageCaption: 'Fracht Kenya · On-Site Field Operations in Nairobi',
    highlights: [
      'Worked on-site in Nairobi auditing international freight documentation, customs handoffs, and logistics coordination.',
      'Observed first-hand how connectivity drops and schema mismatches break naive cloud-only dashboards — directly inspiring GridForge-AI’s offline SQLite WAL outbox.',
    ],
    projectId: 'gridforge',
    riverChapter: 'boat',
  },
  {
    id: 'gulf',
    region: 'MENA · Gulf Engineering Corridor',
    title: 'Dubai & Riyadh — Gulf Systems Readiness',
    subtitle: 'Applied AI Governance · FinTech & Energy Infrastructure Focus',
    lat: 25.2048,
    lon: 55.2708,
    altitudeKm: 18,
    zoom: 2.1,
    accent: '#e2b458',
    persona: 'gulf',
    image: '/assets/story/tata-tribute.webp',
    imageCaption: 'Clean Energy & Industrial Innovation Pavilion — Jaipur to Gulf',
    highlights: [
      'Built AetherQ (governed read-only SQL + pgvector RAG) and Finandrome AI (human-authorized 6-role Apache Fineract lending) aligned with regulated enterprise & FinTech environments.',
      'Available for high-velocity SWE, Backend & Applied AI teams across Dubai, Abu Dhabi, Riyadh, and Doha.',
    ],
    projectId: 'finandrome',
    riverChapter: 'futures',
  },
  {
    id: 'europe',
    region: 'Europe & Remote US · Global Engineering',
    title: 'Zurich · London · Remote US (Grids Apps LLC)',
    subtitle: 'Software Engineer Intern (Remote) · Open to European & Global Roles',
    lat: 47.3769,
    lon: 8.5417,
    altitudeKm: 42,
    zoom: 1.85,
    accent: '#38bdf8',
    persona: 'core',
    image: '/assets/story/jecrc-incubation.webp',
    imageCaption: 'Cross-Border Engineering Delivery · Remote Production Shipping',
    highlights: [
      'Remote Software Engineer Intern at Grids Apps LLC: shipped production React, Node.js, and REST API features across distributed time zones.',
      'Engineering craft calibrated to European standards: verifiable test suites (236 local tests), explicit verification scope, and defense-in-depth security.',
    ],
    projectId: 'aetherq',
    riverChapter: 'aim',
  },
];

// Simplified real geographic outlines [lon, lat] for fast 60fps zero-dependency 3D projection
const CONTINENTS: { name: string; highlight?: boolean; coords: [number, number][] }[] = [
  {
    name: 'India',
    coords: [
      [68.2, 23.7], [70.4, 28.0], [74.6, 32.5], [77.5, 35.4], [79.2, 31.2], [81.0, 30.1],
      [88.2, 27.4], [95.0, 28.2], [97.0, 27.0], [93.2, 22.0], [88.9, 21.6], [85.8, 19.8],
      [80.3, 13.1], [77.5, 8.1], [74.8, 13.0], [72.8, 19.0], [72.6, 21.8], [69.0, 22.5], [68.2, 23.7],
    ],
  },
  {
    name: 'Rajasthan',
    highlight: true,
    coords: [
      [69.5, 26.9], [70.9, 28.0], [73.8, 30.0], [75.8, 28.6], [77.6, 27.4],
      [78.2, 26.6], [76.8, 25.0], [74.6, 23.4], [72.5, 24.4], [70.9, 25.3], [69.5, 26.9],
    ],
  },
  {
    name: 'Arabia',
    coords: [
      [35.0, 29.5], [39.0, 32.0], [48.0, 30.0], [51.5, 25.5], [56.3, 26.2],
      [59.8, 22.5], [54.0, 17.0], [43.5, 12.7], [39.0, 21.5], [35.0, 29.5],
    ],
  },
  {
    name: 'Africa',
    coords: [
      [-17.0, 14.7], [-5.8, 35.8], [10.5, 37.0], [32.5, 31.2], [43.0, 11.8],
      [51.2, 11.8], [41.5, -1.5], [39.5, -10.0], [35.5, -24.0], [20.0, -34.8],
      [14.5, -22.0], [9.5, 4.0], [-8.0, 5.0], [-17.0, 14.7],
    ],
  },
  {
    name: 'Europe',
    coords: [
      [-9.2, 38.7], [-9.0, 43.0], [-1.5, 43.4], [-4.5, 48.4], [2.0, 51.0], [8.5, 54.0],
      [10.5, 57.7], [18.0, 60.0], [28.0, 60.5], [30.0, 46.5], [23.7, 38.0],
      [15.6, 38.0], [12.5, 41.9], [7.5, 43.8], [3.0, 42.4], [-5.4, 36.1], [-9.2, 38.7],
    ],
  },
  {
    name: 'AsiaNorth',
    coords: [
      [30.0, 60.5], [60.0, 68.0], [105.0, 72.0], [142.0, 60.0], [135.0, 43.0],
      [121.0, 31.0], [108.0, 20.0], [100.0, 13.5], [97.0, 27.0], [88.2, 27.4],
      [77.5, 35.4], [62.0, 36.0], [48.0, 30.0], [36.0, 37.0], [30.0, 46.5], [30.0, 60.5],
    ],
  },
];

const ARCS: [number, number][] = [
  [0, 1], // Jaipur -> IIT Roorkee/Bombay
  [0, 2], // Jaipur -> Nairobi
  [0, 3], // Jaipur -> Dubai/Riyadh
  [3, 4], // Gulf -> Europe
  [0, 4], // Jaipur -> Europe
];

const DEG = Math.PI / 180;

function latLonToVec(lat: number, lon: number): [number, number, number] {
  const phi = lat * DEG;
  const lam = lon * DEG;
  return [
    Math.cos(phi) * Math.sin(lam),
    Math.sin(phi),
    Math.cos(phi) * Math.cos(lam),
  ];
}

function projectPoint(
  lat: number,
  lon: number,
  rotLon: number,
  rotLat: number,
  cx: number,
  cy: number,
  radius: number,
) {
  const [x0, y0, z0] = latLonToVec(lat, lon - rotLon);
  const cp = Math.cos(rotLat * DEG);
  const sp = Math.sin(rotLat * DEG);
  const y1 = y0 * cp - z0 * sp;
  const z1 = y0 * sp + z0 * cp;
  return {
    x: cx + x0 * radius,
    y: cy - y1 * radius,
    z: z1,
    visible: z1 > -0.08,
  };
}

export default function OrbitalFootprintModal({
  onClose,
  onOpenProject,
  onWatchRiver,
}: {
  onClose: () => void;
  onOpenProject?: (projectId: string) => void;
  onWatchRiver?: (chapter: string) => void;
}) {
  useScrollLock(true);
  const reduced = useReducedMotionPref();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [stationIdx, setStationIdx] = useState(0);
  const [divePlaying, setDivePlaying] = useState(true);
  const [divePhase, setDivePhase] = useState<'orbit' | 'regional' | 'locked'>('orbit');
  const [liveAlt, setLiveAlt] = useState(420);

  const camRef = useRef({
    lon: 55,
    lat: 16,
    zoom: 1.0,
    targetLon: STATIONS[0].lon,
    targetLat: STATIONS[0].lat,
    targetZoom: STATIONS[0].zoom,
    dragging: false,
    lastX: 0,
    lastY: 0,
  });

  const station = STATIONS[stationIdx];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') {
        setDivePlaying(false);
        setStationIdx((i) => (i + 1) % STATIONS.length);
      } else if (e.key === 'ArrowLeft') {
        setDivePlaying(false);
        setStationIdx((i) => (i - 1 + STATIONS.length) % STATIONS.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  // Trigger smooth multi-stage satellite dive whenever station changes
  useEffect(() => {
    const st = STATIONS[stationIdx];
    camRef.current.targetLon = st.lon;
    camRef.current.targetLat = st.lat;
    camRef.current.targetZoom = 1.05;
    setDivePhase('orbit');
    setLiveAlt(420);

    const t1 = window.setTimeout(() => {
      camRef.current.targetZoom = Math.min(1.65, st.zoom * 0.72);
      setDivePhase('regional');
      setLiveAlt(Math.max(85, Math.round(st.altitudeKm * 12)));
    }, reduced ? 20 : 620);

    const t2 = window.setTimeout(() => {
      camRef.current.targetZoom = st.zoom;
      setDivePhase('locked');
      setLiveAlt(st.altitudeKm);
    }, reduced ? 40 : 1450);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [stationIdx, reduced]);

  // Optional auto-tour stepping cleanly through all orbital stops
  useEffect(() => {
    if (!divePlaying) return;
    const timer = window.setTimeout(() => {
      setStationIdx((i) => (i + 1) % STATIONS.length);
    }, 6400);
    return () => window.clearTimeout(timer);
  }, [divePlaying, stationIdx]);

  // 60fps 3D Satellite Earth Renderer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const t0 = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = (now: number) => {
      const t = reduced ? 0 : (now - t0) / 1000;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cam = camRef.current;
      if (!cam.dragging) {
        cam.lon += (cam.targetLon - cam.lon) * 0.065;
        cam.lat += (cam.targetLat - cam.lat) * 0.065;
      }
      cam.zoom += (cam.targetZoom - cam.zoom) * 0.055;

      // Deep orbital starfield backdrop
      const bg = ctx.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
      bg.addColorStop(0, '#0a192e');
      bg.addColorStop(0.55, '#050a14');
      bg.addColorStop(1, '#020409');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Subtle deterministic starfield
      ctx.fillStyle = 'rgba(215, 232, 255, 0.55)';
      for (let i = 0; i < 64; i += 1) {
        const sx = ((i * 197.3) % 1) * w;
        const sy = ((i * 89.7) % 1) * h;
        const twinkle = 0.25 + 0.5 * Math.sin(t * 1.4 + i);
        ctx.globalAlpha = twinkle;
        ctx.fillRect(sx, sy, i % 5 === 0 ? 1.8 : 1.1, i % 5 === 0 ? 1.8 : 1.1);
      }
      ctx.globalAlpha = 1;

      const cx = w * 0.5;
      const cy = h * 0.5;
      const baseRadius = Math.min(w, h) * 0.36;
      const radius = baseRadius * cam.zoom;

      // Atmospheric Fresnel halo
      const atmo = ctx.createRadialGradient(cx, cy, radius * 0.88, cx, cy, radius * 1.16);
      atmo.addColorStop(0, 'rgba(56, 189, 248, 0.36)');
      atmo.addColorStop(0.55, 'rgba(56, 189, 248, 0.11)');
      atmo.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = atmo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.16, 0, Math.PI * 2);
      ctx.fill();

      // Clip interior of Earth sphere
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      // Earth ocean spherical shading
      const earthGrad = ctx.createRadialGradient(
        cx - radius * 0.28,
        cy - radius * 0.25,
        radius * 0.08,
        cx,
        cy,
        radius * 1.04,
      );
      earthGrad.addColorStop(0, '#102d4f');
      earthGrad.addColorStop(0.55, '#07172b');
      earthGrad.addColorStop(1, '#030812');
      ctx.fillStyle = earthGrad;
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

      // Subtle latitude / longitude orbital telemetry grid
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.09)';
      ctx.lineWidth = 0.8;
      for (let lat = -60; lat <= 60; lat += 20) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 6) {
          const p = projectPoint(lat, lon, cam.lon, cam.lat, cx, cy, radius);
          if (p.visible) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }
      for (let lon = -180; lon < 180; lon += 20) {
        ctx.beginPath();
        let started = false;
        for (let lat = -80; lat <= 80; lat += 6) {
          const p = projectPoint(lat, lon, cam.lon, cam.lat, cx, cy, radius);
          if (p.visible) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Draw continental & Rajasthan highlighted polygons
      for (const poly of CONTINENTS) {
        const pts = poly.coords.map(([lon, lat]) => projectPoint(lat, lon, cam.lon, cam.lat, cx, cy, radius));
        if (!pts.some((p) => p.visible)) continue;

        ctx.beginPath();
        let open = false;
        for (const p of pts) {
          if (!p.visible) {
            open = false;
            continue;
          }
          if (!open) {
            ctx.moveTo(p.x, p.y);
            open = true;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }

        if (poly.highlight) {
          // Rajasthan state illuminates in luminous sandstone gold when zoomed into India/Jaipur!
          const activeIndia = stationIdx === 0 || stationIdx === 1;
          ctx.fillStyle = activeIndia ? 'rgba(251, 191, 36, 0.34)' : 'rgba(251, 191, 36, 0.16)';
          ctx.strokeStyle = activeIndia ? 'rgba(253, 224, 71, 0.95)' : 'rgba(251, 191, 36, 0.6)';
          ctx.lineWidth = activeIndia ? 2.1 : 1.2;
          ctx.shadowColor = 'rgba(251, 191, 36, 0.85)';
          ctx.shadowBlur = activeIndia ? 14 : 4;
          ctx.fill();
          ctx.stroke();
          ctx.shadowBlur = 0;
        } else {
          ctx.fillStyle = poly.name === 'India' ? 'rgba(30, 88, 128, 0.44)' : 'rgba(22, 62, 96, 0.32)';
          ctx.strokeStyle = poly.name === 'India' ? 'rgba(125, 211, 252, 0.68)' : 'rgba(125, 211, 252, 0.32)';
          ctx.lineWidth = poly.name === 'India' ? 1.4 : 0.95;
          ctx.fill();
          ctx.stroke();
        }
      }

      // Orbital trajectory arcs connecting stations
      for (const [aIdx, bIdx] of ARCS) {
        const a = STATIONS[aIdx];
        const b = STATIONS[bIdx];
        const steps = 28;
        ctx.beginPath();
        let open = false;
        for (let i = 0; i <= steps; i += 1) {
          const frac = i / steps;
          const lat = a.lat + (b.lat - a.lat) * frac;
          const lon = a.lon + (b.lon - a.lon) * frac;
          const lift = 1 + Math.sin(frac * Math.PI) * 0.08;
          const p = projectPoint(lat, lon, cam.lon, cam.lat, cx, cy, radius * lift);
          if (p.visible) {
            if (!open) {
              ctx.moveTo(p.x, p.y);
              open = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            open = false;
          }
        }
        const isCurrentArc = aIdx === stationIdx || bIdx === stationIdx;
        ctx.strokeStyle = isCurrentArc ? 'rgba(56, 189, 248, 0.82)' : 'rgba(56, 189, 248, 0.28)';
        ctx.lineWidth = isCurrentArc ? 1.9 : 1.0;
        ctx.setLineDash(isCurrentArc ? [] : [4, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Animated satellite pulse traveling along active arc
        if (isCurrentArc && !reduced) {
          const pulseFrac = (t * 0.42 + aIdx * 0.25) % 1;
          const pLat = a.lat + (b.lat - a.lat) * pulseFrac;
          const pLon = a.lon + (b.lon - a.lon) * pulseFrac;
          const pLift = 1 + Math.sin(pulseFrac * Math.PI) * 0.08;
          const sp = projectPoint(pLat, pLon, cam.lon, cam.lat, cx, cy, radius * pLift);
          if (sp.visible) {
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, 3.2, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.shadowColor = '#38bdf8';
            ctx.shadowBlur = 10;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }
      }

      // Station beacon pins + active targeting reticle
      STATIONS.forEach((st, idx) => {
        const p = projectPoint(st.lat, st.lon, cam.lon, cam.lat, cx, cy, radius);
        if (!p.visible) return;
        const active = idx === stationIdx;

        if (active) {
          const ring = (t * 1.15) % 1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 8 + ring * 22, 0, Math.PI * 2);
          ctx.strokeStyle = st.accent;
          ctx.globalAlpha = (1 - ring) * 0.78;
          ctx.lineWidth = 1.6;
          ctx.stroke();
          ctx.globalAlpha = 1;

          // Precision satellite crosshair lock
          ctx.strokeStyle = st.accent;
          ctx.lineWidth = 1.2;
          const rLock = 15;
          ctx.beginPath();
          ctx.moveTo(p.x - rLock - 6, p.y);
          ctx.lineTo(p.x - rLock + 4, p.y);
          ctx.moveTo(p.x + rLock - 4, p.y);
          ctx.lineTo(p.x + rLock + 6, p.y);
          ctx.moveTo(p.x, p.y - rLock - 6);
          ctx.lineTo(p.x, p.y - rLock + 4);
          ctx.moveTo(p.x, p.y + rLock - 4);
          ctx.lineTo(p.x, p.y + rLock + 6);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, active ? 5.2 : 3.4, 0, Math.PI * 2);
        ctx.fillStyle = st.accent;
        ctx.shadowColor = st.accent;
        ctx.shadowBlur = active ? 14 : 6;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Crisp map label
        ctx.font = active ? '600 11px ui-monospace, SFMono-Regular, Menlo, monospace' : '500 10px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillStyle = active ? '#ffffff' : 'rgba(203, 213, 225, 0.8)';
        ctx.fillText(st.id === 'jaipur' ? 'JAIPUR · RAJASTHAN' : st.id.toUpperCase(), p.x + 11, p.y + 4);
      });

      // Subtle atmospheric cloud-veil shimmer during mid-dive
      if (divePhase === 'regional') {
        const veil = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 0.85);
        veil.addColorStop(0, 'rgba(255, 255, 255, 0.14)');
        veil.addColorStop(0.6, 'rgba(125, 211, 252, 0.05)');
        veil.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = veil;
        ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
      }

      ctx.restore();

      // Earth crisp rim specular stroke
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.34)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      if (!reduced) raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [stationIdx, divePhase, reduced]);

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    setDivePlaying(false);
    camRef.current.dragging = true;
    camRef.current.lastX = e.clientX;
    camRef.current.lastY = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!camRef.current.dragging) return;
    const dx = e.clientX - camRef.current.lastX;
    const dy = e.clientY - camRef.current.lastY;
    camRef.current.lastX = e.clientX;
    camRef.current.lastY = e.clientY;
    camRef.current.lon -= dx * 0.25;
    camRef.current.lat = Math.max(-65, Math.min(70, camRef.current.lat + dy * 0.22));
    camRef.current.targetLon = camRef.current.lon;
    camRef.current.targetLat = camRef.current.lat;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    camRef.current.dragging = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Orbital Satellite Footprint — India, Rajasthan, Nairobi & Global"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="dark-canvas fixed inset-0 z-[155] flex items-center justify-center bg-black/86 p-3 backdrop-blur-md sm:p-6"
    >
      <motion.section
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.35, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92dvh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#060a14] text-[#f4f1ec] shadow-[0_32px_110px_rgba(0,0,0,0.85)]"
      >
        {/* Top Telemetry Bar */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#38bdf8]">
              🛰 Orbital Satellite Footprint · Live 3D Projection
            </p>
            <h2 className="mt-0.5 font-display text-2xl tracking-wide text-white sm:text-3xl">
              Orbit → India → Rajasthan → Nairobi → Global
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDivePlaying((v) => !v)}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold transition ${
                divePlaying
                  ? 'border-[#38bdf8]/60 bg-[#38bdf8]/15 text-[#7dd3fc]'
                  : 'border-white/15 bg-white/5 text-white/80 hover:border-white/30'
              }`}
            >
              {divePlaying ? '⏸ Auto-Dive Active' : '▶ Launch Auto-Dive'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close orbital map"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm text-white transition hover:bg-white/20"
            >
              ✕
            </button>
          </div>
        </header>

        {/* Main Split: 3D Interactive Satellite Globe + Ground Station Evidence */}
        <div className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)]">
          {/* Left: 60fps 3D Satellite Canvas */}
          <div className="relative min-h-[340px] border-b border-white/10 lg:min-h-[520px] lg:border-b-0 lg:border-r">
            <canvas
              ref={canvasRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
            />

            {/* Orbital Telemetry HUD Overlay */}
            <div className="pointer-events-none absolute left-4 top-4 flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
              <span className="rounded-md border border-[#38bdf8]/35 bg-[#040914]/82 px-2.5 py-1 text-[#7dd3fc] backdrop-blur">
                LAT {station.lat >= 0 ? `${station.lat.toFixed(2)}°N` : `${Math.abs(station.lat).toFixed(2)}°S`} · LON {station.lon.toFixed(2)}°E
              </span>
              <span className="rounded-md border border-white/15 bg-[#040914]/82 px-2.5 py-1 text-white/85 backdrop-blur">
                ALT {liveAlt} KM · {divePhase === 'locked' ? 'TARGET LOCKED' : divePhase === 'regional' ? 'ATMOSPHERIC DIVE' : 'ORBITAL ACQ'}
              </span>
            </div>

            <div className="pointer-events-none absolute bottom-3 left-4 font-mono text-[10px] text-white/55">
              Drag globe to orbit · Select any ground station →
            </div>
          </div>

          {/* Right: Ground Station Dossier & Fieldwork Proof */}
          <div className="flex flex-col justify-between gap-4 overflow-y-auto p-5">
            <div className="space-y-4">
              {/* Station Selector Pills */}
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Orbital stations">
                {STATIONS.map((st, idx) => (
                  <button
                    key={st.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === stationIdx}
                    onClick={() => {
                      setDivePlaying(false);
                      setStationIdx(idx);
                    }}
                    className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                      idx === stationIdx
                        ? 'border-[#38bdf8] bg-[#38bdf8]/15 text-white'
                        : 'border-white/12 bg-white/[0.03] text-white/65 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {st.id === 'jaipur'
                      ? '01 · Rajasthan'
                      : st.id === 'iit-arc'
                        ? '02 · IITs'
                        : st.id === 'nairobi'
                          ? '03 · Nairobi'
                          : st.id === 'gulf'
                            ? '04 · Gulf'
                            : '05 · Europe'}
                  </button>
                ))}
              </div>

              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em]" style={{ color: station.accent }}>
                  {station.region}
                </p>
                <h3 className="mt-1 font-display text-3xl tracking-wide text-white">{station.title}</h3>
                <p className="mt-0.5 text-xs font-medium text-[#9cb0c9]">{station.subtitle}</p>
              </div>

              {station.image && (
                <figure className="overflow-hidden rounded-xl border border-white/12 bg-black/50">
                  <img
                    src={station.image}
                    alt={station.imageCaption ?? station.title}
                    className="aspect-[16/9] w-full object-cover"
                  />
                  {station.imageCaption && (
                    <figcaption className="px-3 py-2 font-mono text-[10px] text-white/75">
                      {station.imageCaption}
                    </figcaption>
                  )}
                </figure>
              )}

              <ul className="space-y-2 text-xs leading-relaxed text-[#cfd9e8]">
                {station.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: station.accent }} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Strip */}
            <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
              {station.projectId && onOpenProject && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenProject(station.projectId!);
                  }}
                  className="rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-[#070b14] transition hover:opacity-90"
                >
                  Inspect Related System ↗
                </button>
              )}
              {station.riverChapter && onWatchRiver && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onWatchRiver(station.riverChapter!);
                  }}
                  className="rounded-lg border border-[#38bdf8]/45 bg-[#38bdf8]/12 px-3.5 py-2 text-xs font-semibold text-[#7dd3fc] transition hover:bg-[#38bdf8]/20"
                >
                  ▶ Watch in 3D River View
                </button>
              )}
              <button
                type="button"
                onClick={() => setMandyPersona(station.persona)}
                className="ml-auto rounded-lg border border-white/15 bg-white/5 px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/80 transition hover:border-white/35 hover:text-white"
                title="Switch Mandy's 3D finish to match this region"
              >
                Sync Mandy: {station.persona}
              </button>
            </div>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}
