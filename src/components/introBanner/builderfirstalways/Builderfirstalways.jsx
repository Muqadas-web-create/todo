import React from 'react'

const engagementPoints = [
  {
    id: '01',
    title: 'Early Contractor Engagement',
    text: 'In at design stage - catching buildability issues and aligning costs before approval sends begin.',
  },
  {
    id: '02',
    title: 'Feasibility First',
    text: 'Site constraints, council rules, subcontractor availability - all validated before we quote.',
  },
  {
    id: '03',
    title: 'Open-Book Pricing',
    text: 'Line-item transparency and practical value engineering so you always understand where money goes.',
  },
]

const trustPointRows = [
  ['Licensed Builder', 'Fully Insured'],
  ['Fixed Price Contracts', '10-Year Warranty'],
  ['150+ Projects Built', 'Weekly Site Reports'],
]

function Builderfirstalways() {
  return (
    <section className='relative w-full overflow-hidden bg-[#48c6e7] px-6 py-10 text-[#0b1522] sm:px-10 lg:px-16 lg:py-12'>
      <div className='relative mx-auto grid w-full grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16'>
        <div>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#1d4150]'>SPH BUILT</p>
          <h2 className='mt-2 font-barlow text-[68px] font-black uppercase leading-[0.85] sm:text-[90px]'>
            <span className='block text-[#06101d]'>Builder</span>
            <span className='block text-[#eaf8ff]'>First.</span>
            <span className='block text-[#06101d]'>Always.</span>
          </h2>

          <p className='mt-7 max-w-md text-sm leading-7 text-[#153444]'>
            Most construction problems start before a builder sets foot on site. We flip that - engaging early,
            advising honestly, and protecting your investment from the first conversation.
          </p>

          <div className='mt-9 border-t border-[#5fbcd3]'>
            {engagementPoints.map((point) => (
              <article key={point.id} className='grid grid-cols-[70px_1fr] gap-3 border-b border-[#5fbcd3] py-8 lg:py-10'>
                <p className='text-4xl font-bold leading-none text-[#71b8ce]'>{point.id}</p>
                <div className='pr-5'>
                  <h3 className='text-base font-black text-[#0d1a28]'>{point.title}</h3>
                  <p className='mt-2 text-xs leading-7 text-[#1d4254]'>{point.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className='relative flex flex-col justify-start pt-28 pb-4 lg:pt-52 lg:pb-9'>
          <div className='relative max-w-[580px] pt-6 lg:pt-10'>
            <div className='pointer-events-none absolute inset-0 z-0 hidden items-center justify-center lg:flex'>
              <span className='text-[140px] font-black uppercase leading-none tracking-tight text-[#5ed0ee]/80'>FIRST</span>
            </div>

            <blockquote className='relative z-10 max-w-[560px] font-serif text-[20px] italic leading-[1.3] text-[#0f1826] sm:text-[24px] lg:text-[30px]'>
              "Bring us in early and we can save you money, time, and heartache. We&apos;re partners in your project
              &mdash; not just contractors who show up after the hard decisions are made."
            </blockquote>
          </div>

          <div className='relative z-10 mt-10 max-w-[700px] text-sm text-[#102536]'>
            {trustPointRows.map((row, rowIndex) => (
              <div
                key={row.join('-')}
                className={`grid grid-cols-1 gap-y-4 border-[#5fbcd3] py-4 sm:grid-cols-2 sm:gap-x-12 ${
                  rowIndex === 0 ? 'border-t' : ''
                } border-b`}
              >
                {row.map((item) => (
                  <p key={item} className='flex items-center gap-2'>
                    <span className='text-[7px] leading-none'>■</span>
                    <span>{item}</span>
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Builderfirstalways
