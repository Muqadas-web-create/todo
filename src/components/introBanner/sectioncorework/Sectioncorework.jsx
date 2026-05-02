import React from 'react'

const coreWorkItems = [
  {
    id: '01',
    title: 'Major Renovations',
    description:
      'Complete home transformations - structural, cosmetic, or full gut. Delivered on time, with a single point of contact from demolition to paint.',
  },
  {
    id: '02',
    title: 'New Build Homes',
    description:
      'Custom homes built exactly to your specs. Every trade managed, every milestone tracked - full transparency from slab to handover.',
  },
  {
    id: '03',
    title: 'Duplex Homes',
    description:
      'Dual-occupancy developments that maximise your land&apos;s yield, ideal for investors or owner-occupiers who want to generate returns.',
  },
  {
    id: '04',
    title: 'Feasibility & Advice',
    description:
      'Builder-first advice before design. We assess site, constraints and real costs - protecting you from expensive surprises down the track.',
  },
]

function SectionCoreWork() {
  return (
    <section className='w-full bg-[#f3f3f3] px-6 py-10 text-[#0a0f17] sm:px-10 lg:px-16 lg:py-12'>
      <div className='mx-auto w-full'>
        <div className='flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between'>
          <div>
            <p className='text-[10px] font-semibold uppercase tracking-[0.28em] text-[#67b8cf]'>What We Build</p>
            <h2 className='mt-2 text-[56px] font-black uppercase leading-[0.85] sm:text-[72px]'>
              <span className='block'>Our</span>
              <span className='block'>Core</span>
              <span className='block'>Work</span>
            </h2>
          </div>

          <p className='max-w-3xl pt-1 text-xs leading-7 text-[#3a404b] sm:text-sm'>
            From single-storey extensions to full custom builds and dual-occupancy developments - SPH Built brings the
            same builder-first rigour to every project type. We assess feasibility before we quote, and we deliver what
            we promise.
          </p>
        </div>

        <div className='mt-10 border-t border-[#1d232c]'>
          <div className='grid grid-cols-1 lg:grid-cols-4'>
            {coreWorkItems.map((item) => (
              <article key={item.id} className='min-h-[290px] border-b border-[#d9dde2] px-4 py-7 lg:border-b-0 lg:border-r lg:border-[#d9dde2] lg:px-5'>
                <p className='text-6xl font-bold leading-none text-[#e4e6e8]'>{item.id}</p>
                <h3 className='mt-3 text-2xl font-black uppercase leading-tight text-[#0b1019]'>{item.title}</h3>
                <p className='mt-4 text-xs leading-7 text-[#4a505c]'>{item.description}</p>
                <span className='mt-6 inline-block text-xl text-[#8ac9dd]' aria-hidden='true'>
                  →
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SectionCoreWork
