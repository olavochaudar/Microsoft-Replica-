import React from 'react'


const Footer = () => {
  // Dados dos links para facilitar a manutenção e deixar o código limpo
  const footerLinks = [
    {
      title: "Novidades",
      links: [
        "Copilot para organizações",
        "Copilot para uso pessoal",
        "Microsoft 365",
        "Explorar os produtos da Microsoft",
        "Aplicativos do Windows 11"
      ]
    },
    {
      title: "Microsoft Store",
      links: [
        "Perfil da conta",
        "Centro de Download",
        "Suporte da Microsoft Store",
        "Devoluções",
        "Acompanhamento de pedidos"
      ]
    },
    {
      title: "Educação",
      links: [
        "Microsoft Education",
        "Dispositivos para educação",
        "Microsoft Teams para Educação",
        "Microsoft 365 Education",
        "Office Education",
        "Treinamento e desenvolvimento de educadores",
        "Ofertas para estudantes e pais",
        "Azure para estudantes"
      ]
    },
    {
      title: "Negócios",
      links: [
        "IA da Microsoft",
        "Segurança da Microsoft",
        "Azure",
        "Dynamics 365",
        "Microsoft 365",
        "Microsoft Advertising",
        "Microsoft 365 Copilot",
        "Microsoft Teams"
      ]
    },
    {
      title: "Desenvolvedor e TI",
      links: [
        "Desenvolvedor Microsoft",
        "Microsoft Learn",
        "Suporte para aplicativos de marketplace de IA",
        "Comunidade Microsoft Tech",
        "Microsoft Marketplace",
        "Microsoft Power Platform",
        "Marketplace Rewards",
        "Visual Studio"
      ]
    },
    {
      title: "Empresa",
      links: [
        "Carreiras",
        "Sobre a Microsoft",
        "Notícias da empresa",
        "Privacidade na Microsoft",
        "Investidores",
        "Diversidade e inclusão",
        "Acessibilidade",
        "Sustentabilidade"
      ]
    }
  ]

  const bottomLinks = [
    "Entre em contato com a Microsoft",
    "Privacidade",
    "Gerenciar cookies",
    "Ética e Compliance",
    "Nota Legal",
    "Marcas",
    "Sobre os nossos anúncios",
    "© Microsoft 2026"
  ]

  return (
    <footer className="w-full bg-[#f2f2f2] text-[#616161] font-sans pt-12 pb-8 px-6 md:px-12 mt-12 text-[11px] md:text-xs">

      {/* CONTAINER PRINCIPAL (Alinhado com o resto do site) */}
      <div className="max-w-[1600px] mx-auto">

        {/* --- GRID DE LINKS SUPERIOR --- */}
        {/* 
            Mobile: 1 coluna (grid-cols-1)
            Tablet: 3 colunas (sm:grid-cols-3)
            Desktop: 6 colunas (lg:grid-cols-6)
        */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-y-10 gap-x-4 mb-12">
          {footerLinks.map((section, index) => (
            <div key={index} className="flex flex-col gap-3">
              <h3 className="font-semibold text-[#616161] text-[15px] mb-1">
                {section.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href="#" className="hover:underline transition-all">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* --- BARRA INFERIOR --- */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-0 mt-8">

          {/* LADO ESQUERDO: Idioma e Privacidade */}
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">

            {/* Globo + Idioma */}
            <div className="flex items-center gap-2 cursor-pointer hover:underline">
              <svg className="w-5 h-5 text-[#616161]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S12 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S12 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
              </svg>
              <span>Português (Brasil)</span>
            </div>

            {/* Ícone de Privacidade + Texto */}
            <div className="flex items-center gap-2 cursor-pointer hover:underline">
              {/* Ícone Privacy Choices (Check azul estilizado) */}
              <svg className="w-6 h-4" viewBox="0 0 26 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="0.5" y="0.5" width="25" height="13" rx="6.5" fill="white" stroke="#666666" />
                <path d="M12.5 3.5L14.5 9.5L19.5 3.5" stroke="#0067b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="6.5" cy="7" r="3.5" fill="#0067b8" />
              </svg>
              <span>Suas opções de privacidade</span>
            </div>

            <a href="#" className="hover:underline">Privacidade dos Dados de Saúde do Consumidor</a>

          </div>

          {/* LADO DIREITO: Links Legais */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 lg:justify-end">
            {bottomLinks.map((item, index) => (
              <a key={index} href="#" className="hover:underline whitespace-nowrap">
                {item}
              </a>
            ))}
          </div>

        </div>

        {/* --- TEXTO LEGAL INFERIOR --- */}
        {/* Endereço longo que fica bem pequeno embaixo */}
        <div className="mt-6 text-[10px] md:text-[11px] leading-relaxed text-[#616161]">
          Microsoft do Brasil Importação e Comércio de Software e Video Games Ltda., com sede na cidade de São Paulo, Estado de São Paulo, na Avenida Presidente Juscelino Kubitschek, nº 1.909, conjunto 181, localizado no 18º andar da Torre Sul SP Corporate Towers, Vila Nova Conceição, CEP 04543-907, inscrita no CNPJ sob o nº 04.712.500/0001-07.
        </div>

      </div>
    </footer>
  )
}

export default Footer