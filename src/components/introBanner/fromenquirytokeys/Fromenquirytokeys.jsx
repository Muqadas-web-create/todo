// import React from 'react'

// const processSteps = [
//   {
//     id: '01',
//     title: 'Discovery Call',
//     text: 'First 30 min chat about your project goals, scope and budget - no obligation.',
//   },
//   {
//     id: '02',
//     title: 'Site Feasibility',
//     text: 'On-site assessment and feasibility checks before any design spend.',
//   },
//   {
//     id: '03',
//     title: 'Design Review',
//     text: 'We work with your designer to ensure buildability at every revision.',
//   },
//   {
//     id: '04',
//     title: 'Fixed Contract',
//     text: 'Agreed scope, cost and timeline - no hidden clauses.',
//   },
//   {
//     id: '05',
//     title: 'Build & Handover',
//     text: 'Supervised build, defect reporting, and post-handover support.',
//   },
// ]

// function Fromenquirytokeys() {
//   return (
//     <section className='w-full bg-[#07101a] text-white'>
//       <div className='relative overflow-hidden px-6 pt-8 sm:px-10 lg:px-16 lg:pt-10'>
//       <div className='pointer-events-none absolute -bottom-2 right-0 hidden text-[430px] font-bold uppercase leading-[1.05] text-[#16212e] lg:block'>
//           5
//         </div>

//         <div className='flex items-start justify-between'>
//           <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#66c2dd]'>SPH BUILT</p>
//           <p className='text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8d98aa]'>Free Consultation</p>
//         </div>

//         <div className='mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16'>
//           <h2 className='font-barlow text-[72px] font-black uppercase leading-[0.82] sm:text-[96px]'>
//             <span className='block text-[#eef2f6]'>From Enquiry</span>
//             <span className='block text-[#eef2f6]'>To <span className='text-[#39c1ea]'>Keys</span></span>
//           </h2>

//           <p className='max-w-[620px] self-end pb-2 text-xs leading-7 text-[#8f9cae] sm:text-sm'>
//             A clear 5-step process so you always know what&apos;s happening and what comes next. No ambiguity - just
//             progress.
//           </p>
//         </div>

//         <div className='mt-10 py-7'>
//           <div className='grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6'>
//             {processSteps.map((step) => (
//               <article key={step.id}>
//                 <div className='mb-5 flex items-center gap-4'>
//                   <span className='flex h-10 w-10 items-center justify-center rounded-full border border-[#2eaed4] text-sm font-bold text-[#2eaed4]'>
//                     {step.id}
//                   </span>
//                   <div className='h-px flex-1 bg-[#223142]' />
//                 </div>
//                 <h3 className='text-base font-black text-[#f2f5f8]'>{step.title}</h3>
//                 <p className='mt-2 text-xs leading-6 text-[#8f9cae]'>{step.text}</p>
//               </article>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* <div className='border-t border-[#101a25] bg-[#020912] px-6 py-12 sm:px-10 lg:px-16 lg:py-16'>
//         <div className='flex items-end justify-between'>
//           <h3 className='font-barlow text-[72px] font-black uppercase leading-[0.82] sm:text-[96px]'>
//             <span className='block text-[#eef2f6]'>Recent</span>
//             <span className='block text-[#39c1ea]'>Projects</span>
//           </h3>
//           <button className='mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6dbed8] transition hover:text-[#9ad8ea]'>
//             View All Work →
//           </button>
//         </div>
//       </div> */}
//     </section>
//   )
// }

// export default Fromenquirytokeys
const steps = [
  {
    number: "01",
    title: "Discovery Call",
    desc: "Free 30-min chat. We understand your vision, site, and budget — no obligation.",
  },
  {
    number: "02",
    title: "Site Feasibility",
    desc: "On-site assessment and cost planning before any design spend.",
  },
  {
    number: "03",
    title: "Design Review",
    desc: "We work with your architect ensuring buildability at every revision.",
  },
  {
    number: "04",
    title: "Fixed Contract",
    desc: "Agreed scope, cost, and programme — no hidden clauses.",
  },
  {
    number: "05",
    title: "Build & Handover",
    desc: "Supervised build, defects inspection, then your keys.",
  },
];

export default function ProcessSection() {
  return (
    <section
      className="w-full"
      style={{ backgroundColor: "#0d0d0d", fontFamily: "'Bebas Neue', Impact, sans-serif" }}
    >
      <div className="max-w-screen-xl mx-auto px-8 md:px-14 pt-16 pb-20">

        {/* ===== HEADING ROW ===== */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-16">
          {/* Big Title */}
          <div
            style={{
              fontFamily: "'Bebas Neue', Impact, sans-serif",
              fontWeight: 900,
              lineHeight: 0.88,
              letterSpacing: "1px",
            }}
          >
            <div
              style={{
                fontSize: "clamp(52px, 8vw, 100px)",
                color: "#ffffff",
              }}
            >
              FROM ENQUIRY
            </div>
            <div
              style={{
                fontSize: "clamp(52px, 8vw, 100px)",
                color: "#ffffff",
              }}
            >
              TO{" "}
              <span style={{ color: "#3bbfd8" }}>KEYS</span>
            </div>
          </div>

          {/* Subtitle */}
          <p
            className="max-w-md text-right"
            style={{
              fontFamily: "sans-serif",
              fontSize: "14px",
              fontWeight: 400,
              color: "rgba(255,255,255,0.45)",
              lineHeight: 1.6,
              letterSpacing: "0.01em",
            }}
          >
            A clear 5-step process so you always know what's happening and what
            comes next. No ambiguity — just progress.
          </p>
        </div>

        {/* ===== STEPS ROW ===== */}
        <div className="relative">
          {/* Horizontal connector line */}
          <div
            className="absolute hidden md:block"
            style={{
              top: "28px",
              left: "calc(10% + 28px)",
              right: "calc(10% + 28px)",
              height: "1px",
              backgroundColor: "rgba(59,191,216,0.25)",
              zIndex: 0,
            }}
          />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-4 relative z-10">
            {steps.map((step) => (
              <div key={step.number} className="flex flex-col items-center text-center">

                {/* Circle */}
                <div
                  className="flex items-center justify-center mb-5 flex-shrink-0"
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    border: "1.5px solid #3bbfd8",
                    backgroundColor: "#0d0d0d",
                    fontFamily: "'Bebas Neue', Impact, sans-serif",
                    fontSize: "18px",
                    fontWeight: 700,
                    color: "#3bbfd8",
                    letterSpacing: "1px",
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  {step.number}
                </div>

                {/* Title */}
                <p
                  className="mb-2"
                  style={{
                    fontFamily: "sans-serif",
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#ffffff",
                    letterSpacing: "0.02em",
                  }}
                >
                  {step.title}
                </p>

                {/* Description */}
                <p
                  style={{
                    fontFamily: "sans-serif",
                    fontSize: "12px",
                    fontWeight: 400,
                    color: "rgba(255,255,255,0.38)",
                    lineHeight: 1.6,
                    maxWidth: "160px",
                  }}
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== RECENT PROJECTS TEASER ===== */}
      <div
        className="w-full flex items-end justify-between px-8 md:px-14 pb-10 pt-4"
        style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
      >
        <div
          style={{
            fontFamily: "'Bebas Neue', Impact, sans-serif",
            fontWeight: 900,
            lineHeight: 0.88,
            letterSpacing: "1px",
          }}
        >
          <div style={{ fontSize: "clamp(48px, 7vw, 88px)", color: "#ffffff" }}>
            RECENT
          </div>
          <div style={{ fontSize: "clamp(48px, 7vw, 88px)", color: "#3bbfd8" }}>
            PROJECTS
          </div>
        </div>

        <a
          href="#"
          className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase hover:opacity-70 transition-opacity"
          style={{
            color: "#3bbfd8",
            fontFamily: "sans-serif",
            letterSpacing: "0.15em",
            fontSize: "11px",
            textDecoration: "none",
            paddingBottom: "8px",
          }}
        >
          VIEW ALL WORK→
        </a>
      </div>
    </section>
  );
}
