import React, { useState, useEffect } from 'react'

const EndSection = () => {
  const slides = [
    {
      id: 1,
      title: 'Mudança da Premier League',
      desc: 'Veja como a Microsoft revolucionou a experiência dos torcedores com IA.',
      btnText: 'Leia a história',
      image: '/redes.png',
      position: 'left',
    },
    {
      id: 2,
      title: 'Proteção da vida marinha',
      desc: 'Encontrar redes de pesca perdidas é difícil, mas a IA da Microsoft ajuda.',
      btnText: 'Leia a história',
      image: '/baleia.p.avif',
      position: 'right',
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
    // py-12 px-6: Margens externas grandes para centralizar o bloco na tela
    <section className="w-full flex justify-center py-12 px-6 bg-white font-sans">

      {/* 
         CONTAINER PRINCIPAL
         max-w-[1250px]: Largura reduzida para igualar o print do Windows 11.
         Isso cria aquele espaço branco generoso nas laterais.
      */}
      <div className="w-full max-w-[1250px] flex flex-col items-center group">

        {/* --- BANNER --- */}
        {/* rounded-xl: Cantos mais arredondados, igual ao estilo moderno do Windows */}
        <div className="relative w-full overflow-hidden rounded-xl shadow-sm bg-gray-100">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`
                w-full transition-opacity duration-500 ease-in-out
                ${index === current ? 'block' : 'hidden'}
              `}
            >
              {/* Altura ajustada: 520px no desktop fica proporcional à largura reduzida */}
              <div className="flex flex-col md:block md:relative w-full min-h-[450px] md:h-[520px]">

                {/* IMAGEM DE FUNDO */}
                <div className="w-full h-[260px] md:h-full md:absolute md:inset-0">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* 
                    CARD BRANCO FLUTUANTE 
                    Mantive o estilo que você gostou, mas ajustei o posicionamento
                    para ficar harmonioso com o novo tamanho do banner.
                */}
                <div className={`
                  relative z-10 bg-white 
                  p-8 md:p-12 
                  md:absolute md:top-1/2 md:-translate-y-1/2 
                  md:max-w-[460px] shadow-md rounded-sm
                  /* Posicionamento do card */
                  ${slide.position === 'right'
                    ? 'md:right-16'
                    : 'md:left-16'
                  }
                `}>
                  <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-4 leading-tight">
                    {slide.title}
                  </h2>
                  <p className="text-base text-slate-700 mb-8 leading-relaxed">
                    {slide.desc}
                  </p>
                  <button className="bg-[#0067b8] hover:bg-[#005da6] text-white px-6 py-3 rounded-[3px] font-semibold text-base transition-colors duration-200 shadow-sm">
                    {slide.btnText}
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* --- CONTROLES EMBAIXO --- */}
        <div className="mt-8 flex items-center gap-8">

          {/* Play/Pause */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="text-slate-800 hover:text-[#0067b8] p-1 focus:outline-none transition-colors"
          >
            {isPlaying ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 5V19M16 5V19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 3L19 12L5 21V3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </button>

          {/* Seta Esquerda */}
          <button onClick={prevSlide} className="group p-1 focus:outline-none">
            <svg
              xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"
              className="w-6 h-6 text-slate-800 group-hover:text-[#0067b8] transition-transform group-hover:-translate-x-1"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>

          {/* Indicadores */}
          <div className="flex items-center gap-4">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`
                    w-3 h-3 rounded-full transition-all duration-300 focus:outline-none
                    ${index === current
                    ? 'bg-slate-900'
                    : 'bg-transparent border border-slate-600 hover:border-slate-800'
                  }
                  `}
              />
            ))}
          </div>

          {/* Seta Direita */}
          <button onClick={nextSlide} className="group p-1 focus:outline-none">
            <svg
              xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"
              className="w-6 h-6 text-slate-800 group-hover:text-[#0067b8] transition-transform group-hover:translate-x-1"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>

        </div>

      </div>
    </section>
  )
}

export default EndSection