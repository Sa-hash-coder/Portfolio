import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import BookshelfCoverFlip from "./BookshelfCoverFlip"
import Physical3DBookViewer from "./Physical3DBookViewer"

gsap.registerPlugin(ScrollTrigger)

interface Certificate {
  title: string
  subtitle: string
  issuer: string
  issueDate: string
  credentialId: string
  label: string
  spineColor: string
  textColor: string
  coverColor: string
  monogram: string
  artVariant: number
  skills: string[]
  description?: string
}

const CERTIFICATES: Certificate[] = [
  {
    title: "ForeSite: Safety & Risk AI",
    subtitle: "Industrial Hazard Detection · Rank 25 BUSIH",
    issuer: "Team ForeSite",
    issueDate: "2026",
    credentialId: "PROJ-FORESITE-26",
    label: "AI SAFETY PLATFORM",
    spineColor: "#141B2B",
    textColor: "#F0F5FA",
    coverColor: "#1A2438",
    monogram: "FS",
    artVariant: 0,
    skills: ["Sentence Transformers", "XGBoost", "NLP Risk Classification", "Python", "MongoDB"],
    description: "Developing an AI-driven platform to identify unsafe workplace conditions and potential hazards. Designed NLP-based risk classification and semantic assessment to prioritize critical industrial safety incident reports.",
  },
  {
    title: "Terraverify: Climate Engine",
    subtitle: "Environmental Verification & Audit Platform",
    issuer: "Environmental Verification",
    issueDate: "2026",
    credentialId: "PROJ-TERRA-02",
    label: "CLIMATE INTELLIGENCE",
    spineColor: "#122419",
    textColor: "#EDF7F1",
    coverColor: "#193323",
    monogram: "TV",
    artVariant: 3,
    skills: ["Environmental Verification", "Scikit-Learn", "Python & Flask", "Data Integrity", "Audit Analytics"],
    description: "Environmental verification and data integrity platform engineered to validate ecological benchmarks, sustainability claims, and sensor audit datasets using robust machine learning heuristics.",
  },
  {
    title: "Findify: Campus Lost & Found",
    subtitle: "University Discovery & Retrieval System",
    issuer: "Bennett Campus Ecosystem",
    issueDate: "2025",
    credentialId: "PROJ-FINDIFY-03",
    label: "REALTIME WEB PLATFORM",
    spineColor: "#301B14",
    textColor: "#FBF3EE",
    coverColor: "#3F231B",
    monogram: "FD",
    artVariant: 2,
    skills: ["JavaScript (ES6+)", "Firebase Realtime DB", "HTML5 & Tailwind CSS", "Cloud Datastore", "Campus UX"],
    description: "Developed a university-focused platform to streamline lost-and-found item reporting, image matching, and discovery. Integrated Google Firebase for real-time data sync and authenticated claiming workflows.",
  },
  {
    title: "NanoVCS: Lightweight VCS",
    subtitle: "Custom Git Internals in Java · CLI & Web DAG",
    issuer: "First-Principles Systems",
    issueDate: "2026",
    credentialId: "PROJ-NANOVCS-04",
    label: "SYSTEMS ENGINEERING",
    spineColor: "#211B29",
    textColor: "#F7F0FB",
    coverColor: "#2B2335",
    monogram: "NV",
    artVariant: 3,
    skills: ["Java", "SHA-256 Storage", "DAG Architecture", "Java HTTP Server", "Tailwind CSS & Vis.js"],
    description: "Custom version control system engineered in Java to replicate core Git internals from the ground up, pairing a CLI tool (init, add, commit, log, branching) with a browser-based repository visualizer.",
  },
  {
    title: "ForestFireWatch",
    subtitle: "Wildfire Risk Prediction & Environmental Monitoring",
    issuer: "Climate Tech · SDG 13 & 15",
    issueDate: "2026",
    credentialId: "PROJ-FFW-05",
    label: "ENVIRONMENTAL AI",
    spineColor: "#2A1E14",
    textColor: "#FDF6EE",
    coverColor: "#372719",
    monogram: "FW",
    artVariant: 0,
    skills: ["Python", "Scikit-learn", "Pandas & NumPy", "NASA FIRMS & ERA5", "Matplotlib & Seaborn"],
    description: "Wildfire prediction system combining NASA FIRMS satellite fire observations and ERA5 meteorological data to estimate fire likelihood, analyze geospatial grid cells, and visualize risk heatmaps.",
  },
]

interface VerifiedCredential {
  title: string
  subtitle: string
  issuer: string
  badge: string
  issueDate: string
  credentialId: string
  meta: string
  accentColor: string
  imageSrc: string
  verifyUrl?: string
  skills: string[]
  description: string
}

const VERIFIED_CERTIFICATES: VerifiedCredential[] = [
  {
    title: "CS201: Elementary Data Structures",
    subtitle: "Saylor University · IACET Accredited Provider",
    issuer: "Saylor University",
    badge: "SAYLOR UNIVERSITY",
    issueDate: "Nov 16, 2026",
    credentialId: "4044238922ST",
    meta: "36 Hours · Grade: 93.55%",
    accentColor: "#1A2438",
    imageSrc: "./certificates/saylor-cs201.png",
    skills: ["Data Structures", "Algorithms", "3.6 CEUs", "IACET Accredited"],
    description: "Completed Saylor University's 36-hour IACET-accredited CS201 course with a 93.55% grade, covering foundational data structures and algorithmic problem solving.",
  },
  {
    title: "CS403: Introduction to Modern Database Systems",
    subtitle: "Saylor University · IACET Accredited Provider",
    issuer: "Saylor University",
    badge: "SAYLOR UNIVERSITY",
    issueDate: "Oct 20, 2026",
    credentialId: "5155865483ST",
    meta: "29 Hours · Grade: 84.00%",
    accentColor: "#193323",
    imageSrc: "./certificates/saylor-cs403.png",
    skills: ["Database Systems", "Relational Modeling", "2.9 CEUs", "IACET Accredited"],
    description: "Completed Saylor University's 29-hour IACET-accredited CS403 course with an 84.00% grade, focusing on relational database architecture, querying, and data management.",
  },
  {
    title: "Introduction to Microprocessors",
    subtitle: "Authorized by Arm Ltd · Offered via Coursera",
    issuer: "Arm Ltd",
    badge: "ARM · COURSERA",
    issueDate: "Sep 19, 2026",
    credentialId: "91T0U78SW4L9",
    meta: "Arm Ltd · Coursera",
    accentColor: "#2B2335",
    imageSrc: "./certificates/arm-microprocessors.png",
    verifyUrl: "https://coursera.org/verify/91T0U78SW4L9",
    skills: ["Microprocessors", "Computer Architecture", "Arm Hardware", "Low-Level Systems"],
    description: "Authorized by Arm Ltd and offered through Coursera, covering microprocessor architecture, instruction execution, and embedded hardware fundamentals.",
  },
  {
    title: "Engineering Reports and Research Publishing",
    subtitle: "Course 2025CSET202 · Bennett University via Coursera",
    issuer: "Bennett University",
    badge: "BENNETT · COURSERA",
    issueDate: "Sep 27, 2026",
    credentialId: "2FM6YNNKNNJI",
    meta: "Bennett University · Coursera",
    accentColor: "#3F231B",
    imageSrc: "./certificates/bennett-engineering-reports.png",
    verifyUrl: "https://coursera.org/verify/2FM6YNNKNNJI",
    skills: ["Technical Writing", "Research Publishing", "Engineering Reports", "2025CSET202"],
    description: "Authorized by Bennett University (School of CSET) via Coursera, focused on structured engineering documentation, technical reporting, and research publication standards.",
  },
  {
    title: "Machine Learning with MATLAB",
    subtitle: "MathWorks Training Services · Self-Paced Course",
    issuer: "MathWorks",
    badge: "MATHWORKS",
    issueDate: "Sep 24, 2025",
    credentialId: "MATHWORKS-ML-25",
    meta: "100% Completion",
    accentColor: "#372719",
    imageSrc: "./certificates/matlab-ml.jpg",
    skills: ["Machine Learning", "MATLAB", "Predictive Modeling", "Classification"],
    description: "Achieved 100% completion of MathWorks' self-paced training course on applied machine learning workflows, feature engineering, and predictive modeling in MATLAB.",
  },
]

export default function CertificatesSection() {
  const pinContainerRef = useRef<HTMLDivElement>(null)
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null)
  const isProgrammaticScrollRef = useRef(false)
  const programmaticTimerRef = useRef<number | null>(null)
  const [activeBookIndex, setActiveBookIndex] = useState(0)
  const [selectedBookIndex, setSelectedBookIndex] = useState(0)
  const [isReaderOpen, setIsReaderOpen] = useState(false)
  const [inspectedCertIndex, setInspectedCertIndex] = useState<number | null>(null)
  const lastIndexRef = useRef(-1)

  const handleOpenReader = (index: number) => {
    setSelectedBookIndex(index)
    setIsReaderOpen(true)
  }

  const selectBookAndScroll = (index: number) => {
    const clamped = Math.min(CERTIFICATES.length - 1, Math.max(0, index))
    lastIndexRef.current = clamped
    setActiveBookIndex(clamped)

    const st = scrollTriggerRef.current
    if (st) {
      const progress = (clamped + 0.5) / CERTIFICATES.length
      const targetY = st.start + progress * (st.end - st.start)

      isProgrammaticScrollRef.current = true
      if (programmaticTimerRef.current) {
        window.clearTimeout(programmaticTimerRef.current)
      }
      programmaticTimerRef.current = window.setTimeout(() => {
        isProgrammaticScrollRef.current = false
      }, 850)

      const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, opts?: { duration?: number }) => void } }).__lenis
      if (lenis) {
        lenis.scrollTo(targetY, { duration: 0.75 })
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" })
      }
    }
  }

  const handleBookClick = (index: number) => {
    if (index !== activeBookIndex) {
      selectBookAndScroll(index)
    } else {
      handleOpenReader(index)
    }
  }

  // Map to the bookshelf book format expected by BookshelfCoverFlip
  const shelfBooks = CERTIFICATES.map((cert) => ({
    title: cert.title,
    subtitle: cert.subtitle,
    label: cert.label,
    spineColor: cert.spineColor,
    textColor: cert.textColor,
    coverColor: cert.coverColor,
    monogram: cert.monogram,
    artVariant: cert.artVariant,
  }))

  useEffect(() => {
    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth < 768

      scrollTriggerRef.current = ScrollTrigger.create({
        trigger: pinContainerRef.current,
        start: "top top",
        end: () => (isMobile ? "+=1100" : "+=2000"),
        pin: true,
        anticipatePin: 1,
        fastScrollEnd: true,
        onUpdate: (self) => {
          if (isProgrammaticScrollRef.current) return
          const idx = Math.min(
            CERTIFICATES.length - 1,
            Math.max(0, Math.floor(self.progress * CERTIFICATES.length))
          )
          // Only update state when the volume index actually changes
          if (idx !== lastIndexRef.current) {
            lastIndexRef.current = idx
            setActiveBookIndex(idx)
          }
        },
      })
      ScrollTrigger.refresh()
    }, pinContainerRef)

    return () => {
      if (programmaticTimerRef.current) {
        window.clearTimeout(programmaticTimerRef.current)
      }
      scrollTriggerRef.current = null
      ctx.revert()
    }
  }, [])

  const currentCert = CERTIFICATES[activeBookIndex] || CERTIFICATES[0]

  return (
    <div className="relative bg-[#EEEAE3] border-t border-[#151412]/15">
      {/* ── Pinned Scroll Stage (Each book opens progressively as you scroll) ── */}
      <div 
        ref={pinContainerRef}
        className="relative h-screen max-h-screen flex flex-col justify-between py-6 sm:py-8 px-4 sm:px-8 md:px-12 lg:px-16 overflow-hidden bg-[#EEEAE3]"
      >
        {/* Top Header Bar */}
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#151412]/15 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#151412]/50">
                  [04] Selected Engineering Projects
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#151412]/30" />
                <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#151412]/70">
                  Scroll-Driven 3D Shelf
                </span>
              </div>
              <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl md:text-5xl text-[#151412] tracking-tight leading-none">
                Curated Project Folios
              </h2>
            </div>

            {/* Scroll Indicator & Progress Segment */}
            <div className="flex flex-col sm:items-end gap-1.5">
              <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-mono text-[#151412]/70">
                <span className="animate-pulse">↓</span>
                <span className="uppercase tracking-widest font-semibold">
                  Scroll to view each book ({activeBookIndex + 1}/5)
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {CERTIFICATES.map((c, i) => (
                  <button
                    key={c.credentialId}
                    type="button"
                    onClick={() => selectBookAndScroll(i)}
                    className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                      i === activeBookIndex
                        ? "w-8 bg-[#151412]"
                        : "w-2 bg-[#151412]/20 hover:bg-[#151412]/40"
                    }`}
                    title={c.title}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3D Bookshelf Viewport (Driven by activeBook prop from scroll) */}
        <div className="my-auto w-full max-w-7xl mx-auto">
          <div className="relative bg-[#E9E4DC]/50 rounded-2xl border border-[#151412]/10 overflow-hidden shadow-[inset_0_2px_12px_rgba(21,20,18,0.04)]">
            {/* Top Stage Tag */}
            <div className="absolute top-3 left-4 sm:left-6 z-10 flex items-center gap-2 pointer-events-none">
              <span 
                className="w-2 h-2 rounded-full transition-colors duration-300" 
                style={{ backgroundColor: currentCert.coverColor }}
              />
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#151412]/60 truncate max-w-[280px] sm:max-w-none">
                Volume 0{activeBookIndex + 1}: {currentCert.title}
              </span>
            </div>

            {/* Bookshelf Component (Zero timing, scroll driven, click to read folio) */}
            <div className="w-full h-[320px] sm:h-[380px] md:h-[440px]">
              <BookshelfCoverFlip
                books={shelfBooks}
                activeBook={activeBookIndex}
                onBookClick={handleBookClick}
                disablePointer={true}
                size={380}
                spineWidth={14}
                speed={75}
                background="transparent"
                advanced={{
                  floorColor: "#151412",
                  floorOpacity: 16,
                  gap: 3,
                  hover: 50,
                  openMs: 380,
                  closeMs: 440,
                  autoPlay: false,
                  shadowOpacity: 45,
                }}
              />
            </div>

            {/* Floating Quick Action: Click to open book reader spread */}
            <div className="absolute bottom-2.5 sm:bottom-3.5 left-1/2 -translate-x-1/2 z-20 pointer-events-auto">
              <button
                type="button"
                onClick={() => handleOpenReader(activeBookIndex)}
                className="flex items-center gap-2 px-3.5 sm:px-4 py-1.5 bg-[#151412] text-[#EEEAE3] rounded-full text-[10px] sm:text-[11px] font-mono uppercase tracking-wider shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer border border-[#EEEAE3]/25"
                title={`Open Volume 0${activeBookIndex + 1} Interactive Folio`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span className="font-medium truncate">Click book to select · Click again to open ↗</span>
              </button>
            </div>

            {/* Bottom Trim Bar with Active Certificate Metadata */}
            <div className="px-4 sm:px-6 py-2.5 sm:py-3 border-t border-[#151412]/10 flex flex-wrap items-center justify-between text-[10px] sm:text-[11px] font-mono text-[#151412]/70 bg-[#EEEAE3]/90 gap-2">
              <div className="flex items-center gap-2 sm:gap-3">
                <span 
                  className="px-2 py-0.5 rounded text-[9px] font-mono font-semibold uppercase tracking-wider"
                  style={{
                    backgroundColor: `${currentCert.coverColor}18`,
                    color: currentCert.coverColor,
                  }}
                >
                  {currentCert.label}
                </span>
                <span className="font-semibold text-[#151412] truncate max-w-[200px] sm:max-w-none">
                  {currentCert.subtitle}
                </span>
              </div>

              <div className="flex items-center gap-3 text-[#151412]/60">
                <span className="hidden sm:inline">ID: {currentCert.credentialId}</span>
                <span className="text-emerald-700 font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 inline-block" />
                  Verified
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Pinned Status Bar */}
        <div className="max-w-7xl mx-auto w-full pt-3 border-t border-[#151412]/15 flex flex-wrap justify-between items-center text-[10px] sm:text-xs font-mono text-[#151412]/50 gap-2">
          <span>Continuous Scroll Archive · Bennett University</span>
          <span>Scroll down to advance volumes or view ledger ↓</span>
        </div>
      </div>

      {/* ── Hall of Achievements: Framed Certifications Gallery ── */}
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-8 md:px-12 lg:px-16 border-t border-[#151412]/15">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#151412]/15 pb-4 mb-10 gap-2">
          <div>
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#151412]/50 block mb-1.5">
              Hall of Achievements · Verified Credentials
            </span>
            <h3 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-[#151412]">
              Certifications Gallery
            </h3>
            <p className="text-xs text-[#151412]/60 font-mono mt-1">
              Click any framed certificate to inspect it in full resolution.
            </p>
          </div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#151412]/50">
            5 Framed Credentials
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {VERIFIED_CERTIFICATES.map((cert, idx) => (
            <div
              key={cert.credentialId}
              onClick={() => setInspectedCertIndex(idx)}
              className="group p-4 bg-[#F7F4EE] border border-[#151412]/15 hover:border-[#151412]/50 rounded-2xl transition-all duration-300 flex flex-col justify-between cursor-pointer shadow-[0_8px_24px_rgba(21,20,18,0.06)] hover:shadow-[0_16px_36px_rgba(21,20,18,0.12)] hover:-translate-y-1"
            >
              <div>
                {/* Framed Certificate Image */}
                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-white border border-[#151412]/15 shadow-inner mb-4">
                  <img
                    src={cert.imageSrc}
                    alt={`${cert.title} — ${cert.issuer}`}
                    loading="lazy"
                    className="w-full h-full object-contain p-1.5 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-[#151412]/0 group-hover:bg-[#151412]/10 transition-colors flex items-end justify-end p-2.5">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity px-2.5 py-1 rounded-full bg-[#151412] text-[#EEEAE3] text-[10px] font-mono uppercase tracking-wider shadow-md">
                      Inspect ↗
                    </span>
                  </div>
                </div>

                {/* Plaque Header */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className="px-2 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider font-semibold border"
                    style={{
                      backgroundColor: `${cert.accentColor}12`,
                      borderColor: `${cert.accentColor}28`,
                      color: cert.accentColor,
                    }}
                  >
                    {cert.badge}
                  </span>
                  <span className="text-[10px] font-mono text-[#151412]/50">
                    {cert.issueDate}
                  </span>
                </div>

                <h4 className="font-['Instrument_Serif'] text-xl sm:text-2xl text-[#151412] leading-snug">
                  {cert.title}
                </h4>
                <p className="mt-0.5 text-[11px] text-[#151412]/65 font-mono">
                  {cert.subtitle}
                </p>
              </div>

              {/* Plaque Footer */}
              <div className="mt-4 pt-3 border-t border-[#151412]/10 flex items-center justify-between text-[10px] font-mono text-[#151412]/60 gap-2">
                <span className="text-emerald-700 font-medium flex items-center gap-1 truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 inline-block shrink-0" />
                  {cert.meta}
                </span>
                {cert.verifyUrl ? (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="px-2.5 py-0.5 rounded-full bg-[#151412] text-[#EEEAE3] hover:bg-black text-[10px] font-mono uppercase tracking-wider transition-all shrink-0"
                  >
                    Verify ↗
                  </a>
                ) : (
                  <span className="text-[#151412]/45 shrink-0">ID: {cert.credentialId}</span>
                )}
              </div>
            </div>
          ))}

          {/* Hall of Achievements Summary Plaque */}
          <div className="p-6 bg-[#151412] text-[#EEEAE3] rounded-2xl flex flex-col justify-between border border-[#151412] shadow-[0_8px_24px_rgba(21,20,18,0.12)]">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#EEEAE3]/60 block mb-2">
                Hall of Achievements
              </span>
              <h4 className="font-['Instrument_Serif'] text-3xl italic text-[#EEEAE3] leading-tight">
                Continuous Learning &amp; Verified Rigor
              </h4>
              <p className="mt-3 text-xs text-[#EEEAE3]/70 font-light leading-relaxed">
                Complementing my B.Tech CSE (AI) track at Bennett University with IACET-accredited coursework in <strong>Data Structures</strong> &amp; <strong>Database Systems</strong>, hardware fundamentals from <strong>Arm</strong>, and applied ML training with <strong>MathWorks</strong>.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#EEEAE3]/20 flex items-center justify-between text-xs font-mono">
              <span className="text-[#EEEAE3]/60">Greater Noida, India</span>
              <span className="px-2.5 py-1 bg-[#EEEAE3]/10 border border-[#EEEAE3]/20 rounded text-[#EEEAE3]">
                B.Tech CSE (AI) · 2029
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Certificate Lightbox Modal ── */}
      {inspectedCertIndex !== null && VERIFIED_CERTIFICATES[inspectedCertIndex] && (
        <div
          onClick={() => setInspectedCertIndex(null)}
          className="fixed inset-0 z-50 bg-[#0A0908]/90 backdrop-blur-md flex flex-col items-center justify-between p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl flex items-center justify-between gap-4 py-2 px-4 rounded-full bg-[#1A1815] border border-[#EEEAE3]/15 text-[#EEEAE3]"
          >
            <div className="flex items-center gap-2.5 truncate">
              <span className="px-2 py-0.5 rounded bg-[#EEEAE3]/10 font-mono text-[10px] uppercase tracking-wider">
                {VERIFIED_CERTIFICATES[inspectedCertIndex].badge}
              </span>
              <span className="font-mono text-xs truncate">
                {VERIFIED_CERTIFICATES[inspectedCertIndex].title}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {VERIFIED_CERTIFICATES[inspectedCertIndex].verifyUrl && (
                <a
                  href={VERIFIED_CERTIFICATES[inspectedCertIndex].verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-mono uppercase tracking-wider transition-colors"
                >
                  Verify ↗
                </a>
              )}
              <button
                type="button"
                onClick={() => setInspectedCertIndex(null)}
                className="px-3 py-1 rounded-full bg-[#EEEAE3]/15 hover:bg-[#EEEAE3] hover:text-[#151412] text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer"
              >
                Close ✕
              </button>
            </div>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="my-auto max-w-4xl w-full flex items-center justify-center"
          >
            <img
              src={VERIFIED_CERTIFICATES[inspectedCertIndex].imageSrc}
              alt={VERIFIED_CERTIFICATES[inspectedCertIndex].title}
              className="max-h-[74vh] w-auto rounded-xl shadow-[0_24px_60px_rgba(0,0,0,0.7)] border border-[#EEEAE3]/15 bg-white"
            />
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md flex items-center justify-between gap-3 py-2 px-4 rounded-full bg-[#1A1815] border border-[#EEEAE3]/15 text-[#EEEAE3] font-mono text-[11px]"
          >
            <button
              type="button"
              onClick={() =>
                setInspectedCertIndex(
                  (inspectedCertIndex - 1 + VERIFIED_CERTIFICATES.length) %
                    VERIFIED_CERTIFICATES.length
                )
              }
              className="px-3 py-1 rounded-full border border-[#EEEAE3]/20 hover:border-[#EEEAE3] cursor-pointer"
            >
              ← Prev
            </button>
            <span className="text-[#EEEAE3]/60">
              {inspectedCertIndex + 1} / {VERIFIED_CERTIFICATES.length}
            </span>
            <button
              type="button"
              onClick={() =>
                setInspectedCertIndex(
                  (inspectedCertIndex + 1) % VERIFIED_CERTIFICATES.length
                )
              }
              className="px-3 py-1 rounded-full border border-[#EEEAE3]/20 hover:border-[#EEEAE3] cursor-pointer"
            >
              Next →
            </button>
          </div>
        </div>
      )}

      {/* Real 3D Physical Book Lift-Out & Page Flipping Stage */}
      <Physical3DBookViewer
        isOpen={isReaderOpen}
        bookIndex={selectedBookIndex}
        books={CERTIFICATES}
        onClose={() => setIsReaderOpen(false)}
        onSelectBook={(idx) => {
          setSelectedBookIndex(idx)
          selectBookAndScroll(idx)
        }}
      />
    </div>
  )
}
