import React from 'react'

const SocialMedias = () => {
  return (
    <section className="w-full flex justify-center">

      <div className='flex flex-wrap items-center gap-3 md:gap-4 w-full max-w-[1250px] px-6 md:px-12 mb-12 mt-4'>

        {/* Texto levemente menor no mobile (text-sm) e normal no desktop (md:text-[15px]) */}
        <p className="text-[#000000] text-sm md:text-[15px] font-normal mr-2 whitespace-nowrap">
          Siga Microsoft
        </p>

        {/* Ícones */}
        <div className="flex items-center gap-3 md:gap-4">
          <img
            className="w-6 h-6 md:w-8 md:h-8 cursor-pointer hover:opacity-80 transition-opacity"
            src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Facebook%202x?scl=1"
            alt="Facebook"
          />
          <img
            className="w-6 h-6 md:w-8 md:h-8 cursor-pointer hover:opacity-80 transition-opacity"
            src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/icon-MSCOM-X-64x64?scl=1"
            alt="X"
          />
          <img
            className="w-6 h-6 md:w-8 md:h-8 cursor-pointer hover:opacity-80 transition-opacity"
            src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/YouTube%202x?scl=1"
            alt="Youtube"
          />
          <img
            className="w-6 h-6 md:w-8 md:h-8 cursor-pointer hover:opacity-80 transition-opacity"
            src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Instagram%202x?scl=1"
            alt="Instagram"
          />
        </div>

      </div>
    </section>
  )
}

export default SocialMedias