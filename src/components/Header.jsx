import React, { useState } from 'react'

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const menuItems = ["Microsoft 365", "Teams", "Copilot", "Windows", "Xbox", "Suporte"]

  return (
    <header className="w-full bg-white relative z-50 shadow-sm md:shadow-none font-sans">

      {/* CONTAINER GERAL */}
      <div className="max-w-[1600px] mx-auto h-[54px] flex items-center justify-between px-4 md:px-16 bg-white relative z-50">

        {/* 
           --- [MOBILE APENAS] LADO ESQUERDO: MENU + BUSCA --- 
           Esses botões só aparecem no mobile (md:hidden) e ficam na esquerda.
        */}
        <div className="flex items-center gap-4 md:hidden">

          {/* 1. BOTÃO HAMBÚRGUER (Agora na esquerda) */}
          <button
            className="flex items-center justify-center w-6 h-6 text-[#242424] focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            )}
          </button>

          {/* 2. BOTÃO DE BUSCA MOBILE (Lupa na esquerda) */}
          <button className="flex items-center justify-center w-6 h-6 text-[#242424]">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 -scale-x-100">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
          </button>
        </div>


        {/* 
           --- CENTRO/ESQUERDA: LOGO + MENU DESKTOP --- 
           Mobile: position absolute + centralizado (left-1/2 -translate-x-1/2).
           Desktop: position static (fluxo normal na esquerda).
        */}
        <div className="flex items-center gap-6 md:gap-8 h-full absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0">

          {/* LOGO */}
          <a href="#" className="flex items-center shrink-0">
            <img
              src="https://img-prod-cms-rt-microsoft-com.akamaized.net/cms/api/am/imageFileData/RE1Mu3b?ver=5c31"
              alt="Microsoft"
              className="w-[108px]"
            />
          </a>

          {/* MENU (Apenas Desktop) */}
          <nav className="hidden md:flex h-full items-center">
            <ul className="flex h-full text-[13px] text-[#242424]">
              {menuItems.map((item) => (
                <li key={item} className="h-full flex items-center relative group px-2 lg:px-3 cursor-pointer">
                  <span className="font-normal">{item}</span>
                  <span className="absolute bottom-[10px] left-2 right-2 h-[3px] bg-black transition-opacity duration-200 opacity-0 group-hover:opacity-100"></span>
                </li>
              ))}
            </ul>
          </nav>
        </div>


        {/* 
           --- LADO DIREITO: AÇÕES --- 
           Desktop: "Toda a Microsoft" + Busca + Carrinho + Perfil.
           Mobile: Apenas Carrinho + Perfil (Busca foi pra esquerda).
        */}
        <div className="flex items-center gap-1 sm:gap-2 text-[13px] text-[#242424] h-full">

          {/* TODA A MICROSOFT (Apenas Desktop) */}
          <div className="hidden xl:flex h-full items-center relative group px-2 mr-1 cursor-pointer">
            <button className="flex items-center gap-1 bg-transparent">
              <span>Toda a Microsoft</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-3 h-3 mt-[2px] transition-transform duration-300 group-hover:rotate-180">
                <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
            <span className="absolute bottom-[10px] left-2 right-2 h-[3px] bg-black transition-opacity duration-200 opacity-0 group-hover:opacity-100"></span>
          </div>

          {/* BUSCA (Apenas Desktop - no mobile ela está na esquerda) */}
          <button className="hidden md:flex items-center justify-center w-9 h-9 hover:bg-[#f2f2f2] rounded-sm transition text-slate-900">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-[18px] h-[18px] -scale-x-100">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
          </button>

          {/* CARRINHO */}
          <button className="flex items-center justify-center w-9 h-9 hover:bg-[#f2f2f2] rounded-sm transition text-slate-900">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 2H4.2L6.3 15H19.5L21.5 6H5.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="8" cy="20" r="2" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="18" cy="20" r="2" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>

          {/* PERFIL */}
          <button className="relative w-9 h-9 flex items-center justify-center cursor-pointer hover:bg-[#f2f2f2] p-1 rounded-sm ml-1">
            <div className="w-[32px] h-[32px] rounded-full border border-[#707070] relative overflow-hidden flex items-end justify-center bg-white">
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-[26px] h-[26px] text-[#707070] mb-[-4px]">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
          </button>

        </div>
      </div>

      {/* MENU MOBILE EXPANSÍVEL */}
      <div
        className={`
          md:hidden absolute top-[54px] left-0 w-full bg-[#f2f2f2] border-b border-gray-300 shadow-xl transition-all duration-300 ease-in-out origin-top z-40
          ${isMobileMenuOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'}
        `}
      >
        <ul className="flex flex-col py-2">
          {menuItems.map((item) => (
            <li key={item} className="border-b border-[#e6e6e6] last:border-none">
              <a href="#" className="block px-6 py-3 text-[15px] text-[#242424] hover:bg-[#e6e6e6]">
                {item}
              </a>
            </li>
          ))}
          <li className="border-t border-gray-300 mt-2 pt-2">
            <a href="#" className="block px-6 py-3 text-[15px] text-[#242424] hover:bg-[#e6e6e6] font-semibold">
              Toda a Microsoft
            </a>
          </li>
          <li>
            <a href="#" className="block px-6 py-3 text-[15px] text-[#242424] hover:bg-[#e6e6e6]">
              Pesquisar
            </a>
          </li>
        </ul>
      </div>

    </header>
  )
}

export default Header