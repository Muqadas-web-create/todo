import React from 'react'

const projectCards = [
  {
    id: 'featured',
    tag: 'New Build Home',
    title: 'Hillside Residence',
    meta: '4 Bed - $1.2M - 11 months - Northern Beaches',
    cardClass:
      'relative min-h-[470px] overflow-hidden border border-[#0f1c2a] bg-[radial-gradient(circle_at_30%_20%,#1d5e7b_0%,#0a2f4a_38%,#061221_70%,#040a14_100%)] p-6 sm:p-8',
  },
  {
    id: 'top',
    tag: 'Major Renovation',
    title: 'Heritage Terrace',
    meta: 'Full Reno - $490K - 6 months',
    cardClass:
      'relative min-h-[230px] overflow-hidden border border-[#0f1c2a] bg-[radial-gradient(circle_at_70%_35%,#674118_0%,#2f1a07_48%,#0b111b_100%)] p-6',
  },
  {
    id: 'bottom',
    tag: 'Duplex Development',
    title: 'Bayside Duplex',
    meta: '4 + 2 Bed - $1.8M - 14 months',
    cardClass:
      'relative min-h-[230px] overflow-hidden border border-[#0f1c2a] bg-[radial-gradient(circle_at_75%_45%,#1b4865_0%,#0c263b_45%,#070f1b_100%)] p-6',
  },
]

function Recentproject() {
  return (
    <section className='w-full bg-[#020a13] text-white'>
      <div className='border-b border-[#0f1c2a] px-6 py-4 sm:px-10 lg:px-16'>
        <div className='flex items-start justify-between'>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-[#6ac3dd]'>SPH BUILT</p>
          <p className='text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8f9aac]'>Free Consultation</p>
        </div>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-[1.7fr_1fr]'>
        <article className={projectCards[0].cardClass}>
          <div className='absolute inset-0 bg-[linear-gradient(to_top,rgba(2,9,18,0.9),rgba(2,9,18,0.2)_45%,transparent)]' />
          <div className='absolute bottom-7 left-6 z-10 sm:bottom-8 sm:left-8'>
            <p className='text-[10px] font-semibold uppercase tracking-[0.22em] text-[#6fc8e1]'>{projectCards[0].tag}</p>
            <h3 className='mt-2 font-barlow text-[40px] font-black uppercase leading-[0.86] sm:text-[48px]'>
              {projectCards[0].title}
            </h3>
            <p className='mt-2 text-xs text-[#95a3b7]'>{projectCards[0].meta}</p>
          </div>
        </article>

        <div className='grid grid-cols-1'>
          {projectCards.slice(1).map((card) => (
            <article key={card.id} className={card.cardClass}>
              <div className='absolute inset-0 bg-[linear-gradient(to_top,rgba(2,9,18,0.88),rgba(2,9,18,0.25)_55%,transparent)]' />
              <div className='absolute bottom-7 left-6 z-10'>
                <p className='text-[10px] font-semibold uppercase tracking-[0.22em] text-[#6fc8e1]'>{card.tag}</p>
                <h3 className='mt-2 font-barlow text-[30px] font-black uppercase leading-[0.86] sm:text-[34px]'>{card.title}</h3>
                <p className='mt-2 text-xs text-[#95a3b7]'>{card.meta}</p>
              </div>
            </article>
          ))}
        </div>
      </div>



 <div className="grid grid-cols-2 border-t border-[#0f1c2a] h-28">
  
       {/* Left Green Box */}
      <div className="bg-[radial-gradient(circle_at_35%_45%,#1d4e2e_0%,#10231a_45%,#060d16_100%)]">
      </div>

     {/* Right Black Box with Left Border Line */}
      <div className="bg-[#020a13] border-l border-[#0f1c2a]">
  </div>

</div>
      {/* <div className='h-28 border-t border-[#0f1c2a] bg-[radial-gradient(circle_at_35%_45%,#1d4e2e_0%,#10231a_45%,#060d16_100%)]' /> */}

    </section>
  )
}

export default Recentproject
