import React from 'react'

const ParaNegocios = () => {
  return (
    <section className="w-full flex justify-center py-12 bg-white">

      {/* 
         CONTAINER GERAL
         - max-w-[1100px]: Mantido (Desktop fica mais estreito/menor como você pediu).
         - px-6: Padding lateral padrão para Mobile.
         - md:px-10: Padding lateral para Desktop.
      */}
      <div className='max-w-[1100px] w-full px-6 md:px-10'>

        {/* TÍTULO DA SEÇÃO */}
        {/* text-2xl no mobile para caber melhor, text-3xl no desktop igual ao original */}
        <h2 className='text-2xl md:text-3xl font-semibold text-[#242424] mb-6'>
          Para negócios
        </h2>

        {/* 
            GRID DE CARDS
            - grid-cols-1: Mobile (1 por linha)
            - sm:grid-cols-2: Tablet (2 por linha)
            - lg:grid-cols-4: Desktop (4 por linha - Original)
        */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>

          {/* CARD 1 */}
          <div className='flex flex-col bg-white shadow-[0_1.6px_3.6px_0_rgba(0,0,0,0.13),0_0.3px_0.9px_0_rgba(0,0,0,0.11)] rounded-sm overflow-hidden h-full group transition-all hover:shadow-lg'>
            <img
              className='w-full h-auto object-cover'
              src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Content-Card-Microsoft-365-Copilot-COMMR-0625?wid=380&hei=213&fit=crop"
              alt="Microsoft 365 Copilot"
            />
            <div className='flex flex-col p-4 flex-grow'>
              <h2 className='text-lg font-bold text-[#242424] mb-2'>Microsoft 365 Copilot</h2>
              <p className='text-sm text-[#242424] mb-6 flex-grow'>
                Com a IA no Microsoft 365 para empresas, você poupa tempo e se concentra no que realmente importa.
              </p>
              <div className="mt-auto">
                <button className='bg-[#0067b8] hover:bg-[#005da6] text-white font-semibold py-2 px-4 rounded-[2px] shadow-sm transition-colors text-sm flex items-center gap-1 group/btn'>
                  Saiba mais
                  <span className="opacity-0 -ml-2 group-hover/btn:opacity-100 group-hover/btn:ml-1 transition-all duration-300">›</span>
                </button>
              </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className='flex flex-col bg-white shadow-[0_1.6px_3.6px_0_rgba(0,0,0,0.13),0_0.3px_0.9px_0_rgba(0,0,0,0.11)] rounded-sm overflow-hidden h-full group transition-all hover:shadow-lg'>
            <img
              className='w-full h-auto object-cover'
              src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Content-Card-Azure-AI-Bloom?wid=380&hei=213&fit=crop"
              alt="Era da IA"
            />
            <div className='flex flex-col p-4 flex-grow'>
              <h2 className='text-lg font-bold text-[#242424] mb-2'>Entre na era da IA</h2>
              <p className='text-sm text-[#242424] mb-6 flex-grow'>
                Crie, comunique e codifique com as soluções de IA da Microsoft.
              </p>
              <div className="mt-auto">
                <button className='bg-[#0067b8] hover:bg-[#005da6] text-white font-semibold py-2 px-4 rounded-[2px] shadow-sm transition-colors text-sm flex items-center gap-1 group/btn'>
                  Explore as soluções de IA
                  <span className="opacity-0 -ml-2 group-hover/btn:opacity-100 group-hover/btn:ml-1 transition-all duration-300">›</span>
                </button>
              </div>
            </div>
          </div>

          {/* CARD 3 */}
          <div className='flex flex-col bg-white shadow-[0_1.6px_3.6px_0_rgba(0,0,0,0.13),0_0.3px_0.9px_0_rgba(0,0,0,0.11)] rounded-sm overflow-hidden h-full group transition-all hover:shadow-lg'>
            <img
              className='w-full h-auto object-cover'
              src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Content-Card-Visual-Studio-Icon?wid=380&hei=213&fit=crop"
              alt="Visual Studio 2026"
            />
            <div className='flex flex-col p-4 flex-grow'>
              <h2 className='text-lg font-bold text-[#242424] mb-2'>Visual Studio 2026</h2>
              <p className='text-sm text-[#242424] mb-6 flex-grow'>
                Tenha o IDE mais abrangente para desenvolvedores .NET e C++ no Windows para criar aplicativos e serviços.
              </p>
              <div className="mt-auto">
                <button className='bg-[#0067b8] hover:bg-[#005da6] text-white font-semibold py-2 px-4 rounded-[2px] shadow-sm transition-colors text-sm flex items-center gap-1 group/btn'>
                  Baixe o Visual Studio 2026
                  <span className="opacity-0 -ml-2 group-hover/btn:opacity-100 group-hover/btn:ml-1 transition-all duration-300">›</span>
                </button>
              </div>
            </div>
          </div>

          {/* CARD 4 */}
          <div className='flex flex-col bg-white shadow-[0_1.6px_3.6px_0_rgba(0,0,0,0.13),0_0.3px_0.9px_0_rgba(0,0,0,0.11)] rounded-sm overflow-hidden h-full group transition-all hover:shadow-lg'>
            <img
              className='w-full h-auto object-cover'
              src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/JIC-DPS-CP01?wid=380&hei=213&fit=crop"
              alt="Nuvem Windows"
            />
            <div className='flex flex-col p-4 flex-grow'>
              <h2 className='text-lg font-bold text-[#242424] mb-2'>PC na Nuvem do Windows 365</h2>
              <p className='text-sm text-[#242424] mb-6 flex-grow'>
                Transmita com segurança sua experiência do Windows da nuvem da Microsoft para qualquer dispositivo.
              </p>
              <div className="mt-auto">
                <button className='bg-[#0067b8] hover:bg-[#005da6] text-white font-semibold py-2 px-4 rounded-[2px] shadow-sm transition-colors text-sm flex items-center gap-1 group/btn'>
                  Adquira hoje
                  <span className="opacity-0 -ml-2 group-hover/btn:opacity-100 group-hover/btn:ml-1 transition-all duration-300">›</span>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default ParaNegocios