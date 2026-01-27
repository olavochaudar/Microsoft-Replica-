import React from 'react'

const Card = () => {
  return (
    // py-12: Espaçamento vertical
    // px-6: Margem lateral padrão para mobile (para não colar na borda do celular)
    <section className="w-full flex justify-center py-12 px-6 bg-white">

      {/* 
         CONTAINER DO GRID
         - max-w-[1250px]: Mesma largura do Banner anterior para manter consistência visual.
         - grid-cols-1: Mobile (1 card por linha).
         - sm:grid-cols-2: Tablet (2 cards por linha).
         - lg:grid-cols-4: Desktop (4 cards por linha).
         - gap-6: Espaço entre os cards.
      */}
      <div className='max-w-[1250px] w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>

        {/* --- CARD 1 --- */}
        <div className='flex flex-col bg-white shadow-[0_1.6px_3.6px_0_rgba(0,0,0,0.13),0_0.3px_0.9px_0_rgba(0,0,0,0.11)] rounded-sm overflow-hidden h-full group transition-all duration-300 hover:shadow-lg'>
          <img
            className='w-full h-auto object-cover'
            src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/gldn-XSS-CP-Xbox-Series-S-Evergreen?wid=297&hei=167&fit=crop"
            alt="Imagem xbox series s"
          />
          {/* flex-grow garante que este div ocupe todo o espaço disponível, empurrando o botão para baixo se necessário */}
          <div className='flex flex-col p-6 flex-grow'>
            <h2 className='text-[21px] font-semibold text-[#242424] mb-2 leading-tight'>
              Xbox Series S
            </h2>
            <p className='text-base text-[#242424] mb-8 flex-grow'>
              Desempenho de última geração no menor de todos os Xbox.
            </p>
            <div className="mt-auto">
              <button className='bg-[#0067b8] hover:bg-[#005da6] text-white font-semibold py-2.5 px-4 rounded-[2px] shadow-sm transition-colors text-[15px] flex items-center gap-1 group/btn'>
                Comprar Xbox Series S
                <span className="opacity-0 -ml-2 group-hover/btn:opacity-100 group-hover/btn:ml-1 transition-all duration-300">›</span>
              </button>
            </div>
          </div>
        </div>

        {/* --- CARD 2 --- */}
        <div className='flex flex-col bg-white shadow-[0_1.6px_3.6px_0_rgba(0,0,0,0.13),0_0.3px_0.9px_0_rgba(0,0,0,0.11)] rounded-sm overflow-hidden h-full group transition-all duration-300 hover:shadow-lg'>
          <img
            className='w-full h-auto object-cover'
            src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/gldn-XSX-CP-Xbox-Series-X?wid=297&hei=167&fit=crop"
            alt="Imagem xbox series x"
          />
          <div className='flex flex-col p-6 flex-grow'>
            <h2 className='text-[21px] font-semibold text-[#242424] mb-2 leading-tight'>
              Xbox Series X
            </h2>
            <p className='text-base text-[#242424] mb-8 flex-grow'>
              O Xbox está ainda mais rápido e poderoso.
            </p>
            <div className="mt-auto">
              <button className='bg-[#0067b8] hover:bg-[#005da6] text-white font-semibold py-2.5 px-4 rounded-[2px] shadow-sm transition-colors text-[15px] flex items-center gap-1 group/btn'>
                Comprar Xbox Series X
                <span className="opacity-0 -ml-2 group-hover/btn:opacity-100 group-hover/btn:ml-1 transition-all duration-300">›</span>
              </button>
            </div>
          </div>
        </div>

        {/* --- CARD 3 --- */}
        <div className='flex flex-col bg-white shadow-[0_1.6px_3.6px_0_rgba(0,0,0,0.13),0_0.3px_0.9px_0_rgba(0,0,0,0.11)] rounded-sm overflow-hidden h-full group transition-all duration-300 hover:shadow-lg'>
          <img
            className='w-full h-auto object-cover'
            src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/gldn-MSFT-CP-Edge?wid=297&hei=167&fit=crop"
            alt="Imagem microsoft edge"
          />
          <div className='flex flex-col p-6 flex-grow'>
            <h2 className='text-[21px] font-semibold text-[#242424] mb-2 leading-tight'>
              Microsoft Edge
            </h2>
            <p className='text-base text-[#242424] mb-8 flex-grow'>
              Desempenho excepcional com mais privacidade, mais velocidade e mais qualidade durante a navegação.
            </p>
            <div className="mt-auto">
              <button className='bg-[#0067b8] hover:bg-[#005da6] text-white font-semibold py-2.5 px-4 rounded-[2px] shadow-sm transition-colors text-[15px] flex items-center gap-1 group/btn'>
                Baixe agora
                <span className="opacity-0 -ml-2 group-hover/btn:opacity-100 group-hover/btn:ml-1 transition-all duration-300">›</span>
              </button>
            </div>
          </div>
        </div>

        {/* --- CARD 4 --- */}
        <div className='flex flex-col bg-white shadow-[0_1.6px_3.6px_0_rgba(0,0,0,0.13),0_0.3px_0.9px_0_rgba(0,0,0,0.11)] rounded-sm overflow-hidden h-full group transition-all duration-300 hover:shadow-lg'>
          <img
            className='w-full h-auto object-cover'
            src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Content-Card-Bing-Wallpaper-Giants-Causeway?wid=297&hei=167&fit=crop"
            alt="Imagem bing wallpaper"
          />
          <div className='flex flex-col p-6 flex-grow'>
            <h2 className='text-[21px] font-semibold text-[#242424] mb-2 leading-tight'>
              Papel de Parede do Bing
            </h2>
            <p className='text-base text-[#242424] mb-8 flex-grow'>
              Baixe o aplicativo gratuito e aproveite vistas deslumbrantes com um plano de fundo novo todos os dias.
            </p>
            <div className="mt-auto">
              <button className='bg-[#0067b8] hover:bg-[#005da6] text-white font-semibold py-2.5 px-4 rounded-[2px] shadow-sm transition-colors text-[15px] flex items-center gap-1 group/btn'>
                Obtenha agora
                <span className="opacity-0 -ml-2 group-hover/btn:opacity-100 group-hover/btn:ml-1 transition-all duration-300">›</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Card