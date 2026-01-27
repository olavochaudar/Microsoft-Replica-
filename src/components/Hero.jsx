import React, { useState, useEffect } from 'react'

const HeroCarousel = () => {
  const slides = [
    {
      id: 1,
      theme: 'light',
      title: 'Microsoft 365',
      desc: (
        <>
          Apresentamos o Microsoft 365 Premium com nossos <br className="hidden md:block" />
          maiores limites de uso e recursos exclusivos do <br className="hidden md:block" />
          Copilot para usuários avançados de IA.
        </>
      ),
      btnText: 'Descubra o Microsoft 365 Premium',
      btnColor: 'bg-[#0067b8] hover:bg-[#005da6] text-white',
      linkText: 'Consulte outras opções para o Microsoft 365',
      linkColor: 'text-[#0067b8]',
      image: '/premium.png',
    },
    {
      id: 2,
      theme: 'dark',
      title: 'Xbox Game Pass Ultimate',
      desc: (
        <>
          Jogue novos títulos desde o primeiro dia. Aproveite <br className="hidden md:block" />
          centenas de jogos de alta qualidade para jogar com <br className="hidden md:block" />
          amigos no console, no PC ou na nuvem.
        </>
      ),
      btnText: 'Participe agora',
      btnColor: 'bg-[#0067b8] hover:bg-[#005da6] text-white',
      linkText: '',
      linkColor: 'text-white',
      image: '/xbox.png',
    }
  ]

  const [current, setCurrent] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    let interval
    if (isPlaying) {
      interval = setInterval(() => {
        nextSlide()
      }, 6000)
    }
    return () => clearInterval(interval)
  }, [current, isPlaying])

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  const goToSlide = (index) => {
    setCurrent(index)
  }

  return (
    <section className="w-full flex flex-col font-sans relative group">

      {/* ÁREA DOS SLIDES */}
      <div className="relative w-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`
              w-full transition-opacity duration-700 ease-in-out
              ${index === current ? 'block' : 'hidden'}
            `}
          >
            {/* CONTAINER DO SLIDE */}
            <div className="flex flex-col md:block md:relative w-full md:h-[580px]">

              {/* IMAGEM */}
              <div className="w-full h-[280px] md:h-full relative md:absolute md:inset-0 z-0">
                <img
                  src={slide.image}
                  alt={slide.title}
                  // Mobile: object-center (Centraliza a imagem/ícones)
                  // Desktop: md:object-right (Mantém o alinhamento original do PC)
                  className="w-full h-full object-cover object-center md:object-right"
                />
              </div>

              {/* CONTEÚDO DE TEXTO */}
              <div className={`
                relative z-10 w-full
                bg-white px-6 py-10
                md:bg-transparent md:absolute md:inset-0 md:flex md:items-center
                md:px-20 lg:px-28
              `}>
                {/* 
                   AQUI ESTÃO AS MUDANÇAS DE ALINHAMENTO:
                   Mobile: flex-col items-center text-center (Tudo centralizado)
                   Desktop: md:items-start md:text-left (Tudo à esquerda, como antes)
                */}
                <div className="max-w-[600px] flex flex-col items-center text-center md:items-start md:text-left mx-auto md:mx-0">

                  {/* TÍTULO */}
                  <h1 className={`
                    text-2xl md:text-4xl font-semibold mb-4
                    text-slate-900 
                    ${slide.theme === 'dark' ? 'md:text-white' : 'md:text-slate-900'}
                  `}>
                    {slide.title}
                  </h1>

                  {/* DESCRIÇÃO */}
                  <p className={`
                    mb-6 text-base font-normal leading-relaxed
                    text-slate-700
                    ${slide.theme === 'dark' ? 'md:text-white' : 'md:text-slate-800'}
                  `}>
                    {slide.desc}
                  </p>

                  {/* BOTÕES */}
                  {/* items-center no mobile, md:items-start no desktop */}
                  <div className="flex flex-col gap-4 items-center md:items-start w-full">
                    <button className={`${slide.btnColor} transition px-6 py-3 rounded-[3px] font-semibold shadow-sm text-base`}>
                      {slide.btnText}
                    </button>

                    {slide.linkText && (
                      <a href="#" className={`
                        font-semibold text-sm flex items-center gap-1 group cursor-pointer hover:underline
                        text-[#0067b8]
                        ${slide.theme === 'dark' ? 'md:text-white' : 'md:text-[#0067b8]'}
                      `}>
                        {slide.linkText}
                        <span className="text-xl transition-transform group-hover:translate-x-1">›</span>
                      </a>
                    )}
                  </div>

                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* BARRA DE CONTROLE */}
      <div className="w-full flex justify-center py-4 bg-white md:bg-transparent md:absolute md:bottom-4 md:z-20">
        <div className="flex items-center gap-6 px-4 py-2 rounded-full md:bg-white/80 md:backdrop-blur-sm md:shadow-sm">

          <button onClick={() => setIsPlaying(!isPlaying)} className="text-slate-700 hover:text-[#0067b8] transition p-1">
            {isPlaying ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" /></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" /></svg>
            )}
          </button>

          <button onClick={prevSlide} className="text-slate-700 hover:text-[#0067b8] transition p-1 group">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 group-hover:-translate-x-1 transition-transform"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
          </button>

          <div className="flex gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full border border-slate-600 transition-all duration-300 ${index === current ? 'bg-slate-900' : 'bg-transparent'}`}
              />
            ))}
          </div>

          <button onClick={nextSlide} className="text-slate-700 hover:text-[#0067b8] transition p-1 group">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 group-hover:translate-x-1 transition-transform"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
          </button>

        </div>
      </div>

    </section>
  )
}

export default HeroCarousel