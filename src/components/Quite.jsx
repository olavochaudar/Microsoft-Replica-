import React from 'react'

const Quite = () => {
  return (
    // 'py-12' adiciona espaço em cima e embaixo da seção
    <section className="w-full flex justify-center py-12">

      {/* 
         MUDANÇAS AQUI:
         1. max-w-6xl: Limita a largura para ficar menor (tipo container).
         2. mx-6: Adiciona a margem externa nas laterais (não encosta na borda).
         3. rounded-md overflow-hidden: Arredonda os cantos da imagem.
      */}
      <div className='relative w-full max-w-6xl mx-6 rounded-md overflow-hidden shadow-sm'>

        {/* IMAGEM DE FUNDO */}
        <img
          className='w-full h-auto min-h-[400px] object-cover object-center'
          src="../public/imgamQuit.avif"
          alt="Windows 11"
        />

        {/* CONTEÚDO (TEXTO) */}
        <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-16">

          <div className="max-w-[480px]">
            <h2 className="text-white text-2xl md:text-4xl font-semibold mb-4 leading-tight">
              Projetado para a vida hoje e amanhã
            </h2>

            <p className="text-white text-sm md:text-base mb-8 leading-relaxed font-medium">
              A próxima geração de jogos. Seus objetivos. Amigos e família. O Windows 11 foi feito para aproximá-lo de tudo o que você mais gosta.
            </p>

            <button className="bg-[#0067b8] hover:bg-[#005da6] text-white font-semibold py-2 px-6 rounded-[2px] transition-colors text-sm md:text-base">
              Veja se o seu PC está pronto
            </button>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Quite