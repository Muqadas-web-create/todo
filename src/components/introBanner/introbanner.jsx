// import React from 'react'

// function IntroBanner() {
//   return (
//     <section className='w-full bg-[#020915] text-white'>

//       {/* ✅ FIXED NAVBAR (ALWAYS VISIBLE) */}
//       <div className='fixed top-0 left-0 w-full z-50 bg-[#020915]/80 backdrop-blur-md border-b border-white/10'>
//         <div className='flex items-center justify-between px-8 py-6'>

//           {/* LEFT */}
//           <div className='text-xl font-bold tracking-[0.2em] text-[#dbe0e7]'>
//             SPH <span className='text-[#0BF1F1]'>BUILT</span>
//           </div>

//           {/* CENTER */}
//           <div className='flex items-center gap-4 text-sm text-[#dbe0e7]'>
//             <span className='h-5 w-px bg-[#dbe0e7]/40'></span>
//             <span>TERMS</span>
//             <span className='h-5 w-px bg-[#dbe0e7]/40'></span>
//           </div>

//           {/* RIGHT */}
//           <div className='text-sm font-semibold uppercase tracking-wider text-[#dbe0e7] cursor-pointer'>
//             FREE CONSULTATION
//           </div>

//         </div>
//       </div>

//       {/* ✅ PUSH CONTENT DOWN (IMPORTANT for fixed navbar) */}
//       <div className='pt-[88px]'>

//         {/* HERO SECTION */}
//         <div className='relative h-[640px] w-full overflow-hidden'>

//           {/* MAIN GRID */}
//           <div className='grid h-full grid-cols-1 lg:grid-cols-2'>

//             {/* LEFT SIDE */}
//             <div className='relative bg-[#050b17] px-8 pb-32 pt-20 sm:px-14 lg:px-16'>

//               <div className='text-[10px] uppercase tracking-[0.35em] text-[#7f8aa0] sm:text-xs'>
//                 SYDNEY'S BUILDER-FIRST CONSTRUCTION COMPANY
//               </div>

//               <h1 className='mt-8 font-barlow uppercase leading-[0.75] tracking-[-0.03em]'>
//                 <span className='block text-[110px] font-black text-white'>WE</span>
//                 <span className='block text-[110px] font-black text-[#46c7ec]'>BUILD</span>
//                 <span className='block text-[110px] font-black text-[#394153]'>YOUR</span>
//                 <span className='block text-[110px] font-black text-white'>VISION</span>
//               </h1>

//               <p className='mt-6 max-w-md text-sm text-[#96a2b8] sm:text-base'>
//                 Major renovations, new build homes & duplex developments delivered by a builder who gets it.
//               </p>

//             </div>

//             {/* RIGHT SIDE */}
//             <div className='relative hidden lg:block'>
//               <div className='absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,#1f6f96_0%,#0b2a44_40%,#050d18_100%)]' />
//               <div className='absolute left-24 top-28 h-px w-32 bg-[#7ac5df]/40' />
//               <div className='absolute left-36 top-48 h-24 w-24 border border-[#71bad5]/20' />
//               <div className='absolute bottom-28 right-20 h-10 w-10 border border-[#8ed3ec]/25' />

//               {/* Badge */}
//               <div className='absolute bottom-6 right-6 flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 border-[#6098c5] text-[#0b2a44]'>
//                 <span className='text-xl text-[#44c3e7] font-bold'>18+</span>
//                 <span className='text-[10px] uppercase text-[#8ed3ec] tracking-widest'>YEARS</span>
//                 <span className='text-[10px] uppercase text-[#8ed3ec] tracking-widest'>EXPERIENCE</span>
//               </div>

//             </div>
//           </div>

//           {/* BOTTOM BAR */}
//           <div className='absolute bottom-0 left-0 right-1/2 grid min-h-[88px] grid-cols-1 items-center bg-[#44c3e7] px-6 py-4 text-[#0d2b3a] sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] sm:px-10 lg:px-12 gap-4'>

//             <div>
//               <p className='text-[10px] font-semibold uppercase tracking-[0.2em]'>Your Name</p>
//               <p className='mt-1 text-sm text-[#2e7089]'>John Smith</p>
//             </div>

//             <div>
//               <p className='text-[10px] font-semibold uppercase tracking-[0.2em]'>Email</p>
//               <p className='mt-1 text-sm text-[#2e7089]'>john@email.com</p>
//             </div>

//             <div>
//               <p className='text-[10px] font-semibold uppercase tracking-[0.2em]'>Project Type</p>
//               <p className='mt-1 text-sm text-[#2e7089]'>Select...</p>
//             </div>

//             <button className='h-12 w-full lg:w-auto min-w-[150px] bg-[#081019] px-6 text-sm font-bold uppercase tracking-[0.08em] text-white transition hover:bg-[#111c2a]'>
//               Get Free Advice →
//             </button>

//           </div>

//         </div>
//       </div>
//     </section>
//   )
// }

// export default IntroBanner
// import { useState } from "react";

// export default function HeroSection() {
//   const [projectType, setProjectType] = useState("");

//   return (
//     <div
//       className="w-full flex flex-col"
//       style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", minHeight: "100vh" }}
//     >
//       {/* ===== NAVBAR ===== */}
//       <nav
//         className="w-full flex items-center justify-between px-8 md:px-10 py-4 absolute top-0 left-0 z-20"
//         style={{ backgroundColor: "transparent" }}
//       >
//         {/* Logo */}
//         <div style={{ fontSize: "22px", letterSpacing: "3px", lineHeight: 1 }}>
//           <span style={{ color: "#fff", fontWeight: 900 }}>SPH </span>
//           <span style={{ color: "#3bbfd8", fontWeight: 900 }}>BUILT</span>
//           <div
//             style={{
//               fontFamily: "sans-serif",
//               fontSize: "8px",
//               color: "rgba(255,255,255,0.3)",
//               letterSpacing: "3px",
//               fontWeight: 700,
//               marginTop: "-2px",
//             }}
//           >
//             PRIVACY
//           </div>
//         </div>

//         {/* Center: Terms */}
//         <span
//           style={{
//             fontFamily: "sans-serif",
//             fontSize: "11px",
//             fontWeight: 700,
//             color: "rgba(255,255,255,0.5)",
//             letterSpacing: "0.15em",
//             textTransform: "uppercase",
//           }}
//         >
//           Terms
//         </span>

//         {/* Right: Contact + Free Consultation */}
//         <div className="flex flex-col items-end">
//           <span
//             style={{
//               fontFamily: "sans-serif",
//               fontSize: "8px",
//               color: "rgba(255,255,255,0.3)",
//               letterSpacing: "3px",
//               fontWeight: 700,
//               textTransform: "uppercase",
//             }}
//           >
//             Contact
//           </span>
//           <a
//             href="#"
//             style={{
//               fontFamily: "sans-serif",
//               fontSize: "12px",
//               fontWeight: 800,
//               color: "#ffffff",
//               letterSpacing: "0.15em",
//               textTransform: "uppercase",
//               textDecoration: "none",
//             }}
//           >
//             Free Consultation
//           </a>
//         </div>
//       </nav>

//       {/* ===== MAIN HERO ===== */}
//       <div className="flex flex-col md:flex-row flex-1" style={{ minHeight: "calc(100vh - 60px)" }}>

//         {/* LEFT PANEL — dark with big text */}
//         <div
//           className="relative flex flex-col justify-between w-full md:w-1/2 px-8 md:px-10 pt-24 pb-0"
//           style={{ backgroundColor: "#0f0f0f" }}
//         >
//           {/* Tagline */}
//           <div>
//             <p
//               className="mb-4"
//               style={{
//                 fontFamily: "sans-serif",
//                 fontSize: "11px",
//                 fontWeight: 800,
//                 color: "#3bbfd8",
//                 letterSpacing: "0.2em",
//                 textTransform: "uppercase",
//               }}
//             >
//               Sydney's Builder-First Construction Company
//             </p>

//             {/* Mega Heading */}
//             <div
//               style={{
//                 lineHeight: 0.88,
//                 letterSpacing: "-1px",
//                 userSelect: "none",
//               }}
//             >
//               {/* WE */}
//               <div
//                 style={{
//                   fontSize: "clamp(90px, 18vw, 180px)",
//                   fontWeight: 900,
//                   color: "#ffffff",
//                   display: "block",
//                 }}
//               >
//                 WE
//               </div>

//               {/* BUILD */}
//               <div
//                 style={{
//                   fontSize: "clamp(90px, 18vw, 180px)",
//                   fontWeight: 900,
//                   color: "#3bbfd8",
//                   display: "block",
//                 }}
//               >
//                 BUILD
//               </div>

//               {/* YOUR — ghost outline */}
//               <div
//                 style={{
//                   fontSize: "clamp(90px, 18vw, 180px)",
//                   fontWeight: 900,
//                   color: "transparent",
//                   WebkitTextStroke: "2px rgba(255,255,255,0.18)",
//                   display: "block",
//                 }}
//               >
//                 YOUR
//               </div>

//               {/* VISION */}
//               <div
//                 style={{
//                   fontSize: "clamp(90px, 18vw, 180px)",
//                   fontWeight: 900,
//                   color: "#ffffff",
//                   display: "block",
//                 }}
//               >
//                 VISION
//               </div>
//             </div>

//             {/* Body text */}
//             <p
//               className="mt-6"
//               style={{
//                 fontFamily: "sans-serif",
//                 fontSize: "14px",
//                 fontWeight: 400,
//                 color: "rgba(255,255,255,0.45)",
//                 lineHeight: 1.65,
//                 maxWidth: "340px",
//               }}
//             >
//               Major renovations,{" "}
//               <strong style={{ color: "rgba(255,255,255,0.75)", fontWeight: 700 }}>
//                 new build homes
//               </strong>{" "}
//               &amp;{" "}
//               <strong style={{ color: "rgba(255,255,255,0.75)", fontWeight: 700 }}>
//                 duplex developments
//               </strong>{" "}
//               — delivered by a builder who gets it.
//             </p>
//           </div>

//           {/* Spacer before form bar */}
//           <div className="h-20" />
//         </div>

//         {/* RIGHT PANEL — deep teal with geometric shapes */}
//         <div
//           className="relative w-full md:w-1/2 overflow-hidden"
//           style={{ backgroundColor: "#0e2a35", minHeight: "420px" }}
//         >
//           {/* Geometric rectangles — outline style */}
//           {/* Top-right small rect */}
//           <div
//             className="absolute"
//             style={{
//               top: "80px",
//               right: "80px",
//               width: "100px",
//               height: "120px",
//               border: "1px solid rgba(59,191,216,0.2)",
//             }}
//           />
//           {/* Top-right tiny rect */}
//           <div
//             className="absolute"
//             style={{
//               top: "95px",
//               right: "60px",
//               width: "34px",
//               height: "34px",
//               border: "1px solid rgba(59,191,216,0.3)",
//             }}
//           />
//           {/* Center-left medium rect */}
//           <div
//             className="absolute"
//             style={{
//               top: "42%",
//               left: "18%",
//               width: "1px",
//               height: "120px",
//               backgroundColor: "rgba(59,191,216,0.2)",
//             }}
//           />
//           {/* Center large rect */}
//           <div
//             className="absolute"
//             style={{
//               top: "50%",
//               left: "25%",
//               width: "160px",
//               height: "140px",
//               border: "1px solid rgba(59,191,216,0.15)",
//             }}
//           />
//           {/* Bottom-right faint large rect */}
//           <div
//             className="absolute"
//             style={{
//               bottom: "60px",
//               right: "8%",
//               width: "180px",
//               height: "200px",
//               border: "1px solid rgba(59,191,216,0.08)",
//             }}
//           />

//           {/* 18+ Years Experience badge */}
//           <div
//             className="absolute flex flex-col items-center justify-center"
//             style={{
//               bottom: "48px",
//               right: "48px",
//               width: "90px",
//               height: "90px",
//               borderRadius: "50%",
//               border: "1.5px solid rgba(59,191,216,0.4)",
//             }}
//           >
//             <span
//               style={{
//                 fontFamily: "'Bebas Neue', Impact, sans-serif",
//                 fontSize: "28px",
//                 fontWeight: 900,
//                 color: "#3bbfd8",
//                 lineHeight: 1,
//               }}
//             >
//               18+
//             </span>
//             <span
//               style={{
//                 fontFamily: "sans-serif",
//                 fontSize: "9px",
//                 fontWeight: 700,
//                 color: "rgba(59,191,216,0.7)",
//                 textTransform: "uppercase",
//                 letterSpacing: "1px",
//                 lineHeight: 1.3,
//                 textAlign: "center",
//               }}
//             >
//               Years
//               <br />
//               Experience
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* ===== BOTTOM FORM BAR ===== */}
//       <div
//         className="w-full flex flex-col md:flex-row items-stretch md:items-center gap-0"
//         style={{ backgroundColor: "#3bbfd8" }}
//       >
//         {/* Your Name */}
//         <div
//           className="flex flex-col justify-center px-8 py-5 flex-1"
//           style={{ borderRight: "1px solid rgba(0,0,0,0.12)" }}
//         >
//           <label
//             style={{
//               fontFamily: "sans-serif",
//               fontSize: "9px",
//               fontWeight: 800,
//               color: "rgba(0,0,0,0.5)",
//               letterSpacing: "0.18em",
//               textTransform: "uppercase",
//               marginBottom: "4px",
//             }}
//           >
//             Your Name
//           </label>
//           <input
//             type="text"
//             placeholder="John Smith"
//             className="bg-transparent outline-none border-none w-full"
//             style={{
//               fontFamily: "sans-serif",
//               fontSize: "13px",
//               color: "#0a0a0a",
//               caretColor: "#0a0a0a",
//             }}
//           />
//         </div>

//         {/* Email */}
//         <div
//           className="flex flex-col justify-center px-8 py-5 flex-1"
//           style={{ borderRight: "1px solid rgba(0,0,0,0.12)" }}
//         >
//           <label
//             style={{
//               fontFamily: "sans-serif",
//               fontSize: "9px",
//               fontWeight: 800,
//               color: "rgba(0,0,0,0.5)",
//               letterSpacing: "0.18em",
//               textTransform: "uppercase",
//               marginBottom: "4px",
//             }}
//           >
//             Email
//           </label>
//           <input
//             type="email"
//             placeholder="john@email.com"
//             className="bg-transparent outline-none border-none w-full"
//             style={{
//               fontFamily: "sans-serif",
//               fontSize: "13px",
//               color: "#0a0a0a",
//               caretColor: "#0a0a0a",
//             }}
//           />
//         </div>

//         {/* Project Type */}
//         <div
//           className="flex flex-col justify-center px-8 py-5 flex-1"
//           style={{ borderRight: "1px solid rgba(0,0,0,0.12)" }}
//         >
//           <label
//             style={{
//               fontFamily: "sans-serif",
//               fontSize: "9px",
//               fontWeight: 800,
//               color: "rgba(0,0,0,0.5)",
//               letterSpacing: "0.18em",
//               textTransform: "uppercase",
//               marginBottom: "4px",
//             }}
//           >
//             Project Type
//           </label>
//           <select
//             value={projectType}
//             onChange={(e) => setProjectType(e.target.value)}
//             className="bg-transparent outline-none border-none w-full appearance-none cursor-pointer"
//             style={{
//               fontFamily: "sans-serif",
//               fontSize: "13px",
//               color: projectType ? "#0a0a0a" : "rgba(0,0,0,0.45)",
//             }}
//           >
//             <option value="" disabled>Select...</option>
//             <option value="renovation">Major Renovation</option>
//             <option value="new-build">New Build Home</option>
//             <option value="duplex">Duplex Development</option>
//             <option value="other">Other</option>
//           </select>
//         </div>

//         {/* CTA Button */}
//         <button
//           className="flex items-center justify-center gap-3 px-10 py-6 font-black tracking-widest uppercase transition-all duration-200 hover:opacity-90 active:scale-95 flex-shrink-0"
//           style={{
//             backgroundColor: "#0a0a0a",
//             color: "#ffffff",
//             fontFamily: "'Bebas Neue', Impact, sans-serif",
//             fontSize: "16px",
//             letterSpacing: "0.15em",
//             border: "none",
//             cursor: "pointer",
//             minWidth: "220px",
//           }}
//         >
//           Get Free Advice &nbsp;→
//         </button>
//       </div>
//     </div>
//   );
// }
import { useState, useEffect, useRef } from "react";

export default function HeroSection() {
  const [projectType, setProjectType] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      // navbar height ke baad sticky + animation trigger ho
      const navHeight = navRef.current?.offsetHeight || 60;
      setScrolled(window.scrollY > navHeight);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="w-full flex flex-col"
      style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", minHeight: "100vh" }}
    >

      {/* ===== NAVBAR =====
          — scrolled=false  → absolute, transparent (original look)
          — scrolled=true   → fixed, dark bg, logo colors animate
      */}
      <nav
        ref={navRef}
        className="w-full flex items-center justify-between px-8 md:px-10 py-4 z-50"
        style={{
          position: scrolled ? "fixed" : "absolute",
          top: 0,
          left: 0,
          right: 0,
          backgroundColor: scrolled
            ? "rgba(10,10,10,0.96)"
            : "transparent",
          backdropFilter: scrolled ? "blur(14px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(14px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(255,255,255,0.07)"
            : "1px solid transparent",
          transition:
            "background-color 0.4s ease, border-color 0.4s ease",
        }}
      >
        {/* ── LOGO ── */}
        <div style={{ fontSize: "22px", letterSpacing: "3px", lineHeight: 1 }}>
          <div>
            {/* SPH: white → red on scroll */}
            <span
              style={{
                color: scrolled ? "#ff2d55" : "#ffffff",
                fontWeight: 900,
                display: "inline",
                transition: "color 0.45s ease",
              }}
            >
              SPH{" "}
            </span>
            {/* BUILT: cyan → white on scroll */}
            <span
              style={{
                color: scrolled ? "#ffffff" : "#3bbfd8",
                fontWeight: 900,
                display: "inline",
                transition: "color 0.45s ease",
              }}
            >
              BUILT
            </span>
          </div>
          <div
            style={{
              fontFamily: "sans-serif",
              fontSize: "8px",
              color: "rgba(255,255,255,0.3)",
              letterSpacing: "3px",
              fontWeight: 700,
              marginTop: "-2px",
            }}
          >
            PRIVACY
          </div>
        </div>

        {/* ── CENTER: Terms ── */}
        <span
          style={{
            fontFamily: "sans-serif",
            fontSize: "11px",
            fontWeight: 700,
            color: "rgba(255,255,255,0.5)",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}
        >
          Terms
        </span>

        {/* ── RIGHT: Contact / Free Consultation ── */}
        <div className="flex flex-col items-end">
          <span
            style={{
              fontFamily: "sans-serif",
              fontSize: "8px",
              color: "rgba(255,255,255,0.3)",
              letterSpacing: "3px",
              fontWeight: 700,
              textTransform: "uppercase",
            }}
          >
            Contact
          </span>
          <a
            href="#"
            style={{
              fontFamily: "sans-serif",
              fontSize: "12px",
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              textDecoration: "none",
            }}
          >
            Free Consultation
          </a>
        </div>
      </nav>

      {/* ===== MAIN HERO ===== */}
      <div
        className="flex flex-col md:flex-row flex-1"
        style={{ minHeight: "100vh" }}
      >
        {/* LEFT PANEL */}
        <div
          className="relative flex flex-col justify-between w-full md:w-1/2 px-8 md:px-10 pb-0"
          style={{ backgroundColor: "#0f0f0f", paddingTop: "clamp(80px, 10vw, 120px)" }}
        >
          <div>
            <p
              className="mb-4"
              style={{
                fontFamily: "sans-serif",
                fontSize: "11px",
                fontWeight: 800,
                color: "#3bbfd8",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              Sydney's Builder-First Construction Company
            </p>

            <div style={{ lineHeight: 0.88, letterSpacing: "-1px", userSelect: "none" }}>
              <div style={{ fontSize: "clamp(90px, 18vw, 180px)", fontWeight: 900, color: "#ffffff", display: "block" }}>WE</div>
              <div style={{ fontSize: "clamp(90px, 18vw, 180px)", fontWeight: 900, color: "#3bbfd8", display: "block" }}>BUILD</div>
              <div style={{ fontSize: "clamp(90px, 18vw, 180px)", fontWeight: 900, color: "transparent", WebkitTextStroke: "2px rgba(255,255,255,0.18)", display: "block" }}>YOUR</div>
              <div style={{ fontSize: "clamp(90px, 18vw, 180px)", fontWeight: 900, color: "#ffffff", display: "block" }}>VISION</div>
            </div>

            <p
              className="mt-6"
              style={{
                fontFamily: "sans-serif",
                fontSize: "14px",
                fontWeight: 400,
                color: "rgba(255,255,255,0.45)",
                lineHeight: 1.65,
                maxWidth: "340px",
              }}
            >
              Major renovations,{" "}
              <strong style={{ color: "rgba(255,255,255,0.75)", fontWeight: 700 }}>new build homes</strong>{" "}
              &amp;{" "}
              <strong style={{ color: "rgba(255,255,255,0.75)", fontWeight: 700 }}>duplex developments</strong>{" "}
              — delivered by a builder who gets it.
            </p>
          </div>
          <div className="h-24" />
        </div>

        {/* RIGHT PANEL — deep teal with geometric shapes */}
        <div
          className="relative w-full md:w-1/2 overflow-hidden"
          style={{ backgroundColor: "#0e2a35", minHeight: "420px" }}
        >
          <div className="absolute" style={{ top: "80px", right: "80px", width: "100px", height: "120px", border: "1px solid rgba(59,191,216,0.2)" }} />
          <div className="absolute" style={{ top: "95px", right: "60px", width: "34px", height: "34px", border: "1px solid rgba(59,191,216,0.3)" }} />
          <div className="absolute" style={{ top: "42%", left: "18%", width: "1px", height: "120px", backgroundColor: "rgba(59,191,216,0.2)" }} />
          <div className="absolute" style={{ top: "50%", left: "25%", width: "160px", height: "140px", border: "1px solid rgba(59,191,216,0.15)" }} />
          <div className="absolute" style={{ bottom: "60px", right: "8%", width: "180px", height: "200px", border: "1px solid rgba(59,191,216,0.08)" }} />

          {/* 18+ badge */}
          <div
            className="absolute flex flex-col items-center justify-center"
            style={{ bottom: "48px", right: "48px", width: "90px", height: "90px", borderRadius: "50%", border: "1.5px solid rgba(59,191,216,0.4)" }}
          >
            <span style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", fontSize: "28px", fontWeight: 900, color: "#3bbfd8", lineHeight: 1 }}>18+</span>
            <span style={{ fontFamily: "sans-serif", fontSize: "9px", fontWeight: 700, color: "rgba(59,191,216,0.7)", textTransform: "uppercase", letterSpacing: "1px", lineHeight: 1.3, textAlign: "center" }}>
              Years<br />Experience
            </span>
          </div>
        </div>
      </div>

      {/* ===== BOTTOM FORM BAR — left half only ===== */}
      <div
        className="w-full md:w-1/2 flex flex-col md:flex-row items-stretch md:items-center"
        style={{ backgroundColor: "#3bbfd8" }}
      >
        {/* Your Name */}
        <div className="flex flex-col justify-center px-6 py-5 flex-1" style={{ borderRight: "1px solid rgba(0,0,0,0.12)" }}>
          <label style={{ fontFamily: "sans-serif", fontSize: "10px", fontWeight: 800, color: "rgba(0,0,0,0.5)", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "4px" }}>
            Your Name
          </label>
          <input
            type="text"
            placeholder="John Smith"
            className="bg-transparent outline-none border-none w-full"
            style={{ fontFamily: "sans-serif", fontSize: "13px", color: "#0a0a0a", caretColor: "#0a0a0a" }}
          />
        </div>

        {/* Email */}
        <div className="flex flex-col justify-center px-6 py-5 flex-1" style={{ borderRight: "1px solid rgba(0,0,0,0.12)" }}>
          <label style={{ fontFamily: "sans-serif", fontSize: "10px", fontWeight: 800, color: "rgba(0,0,0,0.5)", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "4px" }}>
            Email
          </label>
          <input
            type="email"
            placeholder="john@email.com"
            className="bg-transparent outline-none border-none w-full"
            style={{ fontFamily: "sans-serif", fontSize: "13px", color: "#0a0a0a", caretColor: "#0a0a0a" }}
          />
        </div>

        {/* Project Type */}
        <div className="flex flex-col justify-center px-6 py-5 flex-1" style={{ borderRight: "1px solid rgba(0,0,0,0.12)" }}>
          <label style={{ fontFamily: "sans-serif", fontSize: "10px", fontWeight: 800, color: "rgba(0,0,0,0.5)", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "4px" }}>
            Project Type
          </label>
          <select
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="bg-transparent outline-none border-none w-full appearance-none cursor-pointer"
            style={{ fontFamily: "sans-serif", fontSize: "13px", color: projectType ? "#0a0a0a" : "rgba(0,0,0,0.45)" }}
          >
            <option value="" disabled>Select...</option>
            <option value="renovation">Major Renovation</option>
            <option value="new-build">New Build Home</option>
            <option value="duplex">Duplex Development</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* CTA Button */}
        <button
          className="flex items-center justify-center px-8 py-8 transition-all duration-200 hover:opacity-90 active:scale-95 flex-shrink-0"
          style={{
            backgroundColor: "#0a0a0a",
            color: "#ffffff",
            fontFamily: "'Bebas Neue', Impact, sans-serif",
            fontSize: "14px",
            letterSpacing: "0.14em",
            border: "none",
            cursor: "pointer",
            whiteSpace: "nowrap",
          }}
        >
          Get Free Advice →
        </button>
      </div>

    </div>
  );
}
