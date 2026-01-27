import React from 'react'

const Icones = () => {
  return (
    <section className="w-full py-12 bg-white">
      {/* 
         CONTAINER CENTRALIZADO 
         - flex-col: Mobile (Empilhado verticalmente)
         - md:flex-row: Desktop (Lado a lado - Igual ao original)
         - items-center: Mobile (Centralizado)
         - md:items-start: Desktop (Alinhado ao topo - Igual ao original)
         - gap-10: Mobile (Espaço menor)
         - md:gap-24: Desktop (Espaço original grande)
      */}
      <div className='flex flex-col md:flex-row flex-wrap justify-center items-center md:items-start gap-10 md:gap-24 px-4'>

        {/* --- ITEM 1: Microsoft 365 --- */}
        <div className='flex flex-col items-center gap-4'>
          <img
            src="https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/Link-List-Icons-Microsoft-365?wid=40&hei=40"
            alt="Microsoft 365"
            className="w-10 h-10"
          />
          <a href="#" className='text-[#0067b8] font-semibold underline underline-offset-2 hover:text-[#005da6] text-center'>
            Escolha seu Microsoft 365
          </a>
        </div>

        {/* --- ITEM 2: Xbox --- */}
        <div className='flex flex-col items-center gap-4'>
          <img
            src="https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/Link-List-Icons-Xbox-Games-Consoles?wid=40&hei=40"
            alt="Xbox"
            className="w-10 h-10"
          />
          <a href="https://www.xbox.com/pt-br?icid=MSCOM_QL_Xbox" className='text-[#0067b8] font-semibold underline underline-offset-2 hover:text-[#005da6] text-center'>
            Comprar o Xbox
          </a>
        </div>

        {/* --- ITEM 3: Windows 11 --- */}
        <div className='flex flex-col items-center gap-4'>
          <img
            src="https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/Link-List-Icons-Microsoft-365?wid=40&hei=40"
            alt="Windows 11"
            className="w-10 h-10"
          />
          <a href="#" className='text-[#0067b8] font-semibold underline underline-offset-2 hover:text-[#005da6] text-center'>
            Adquira o Windows 11
          </a>
        </div>

      </div>
    </section>
  )
}

export default Icones