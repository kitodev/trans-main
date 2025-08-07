export default function Referenciak() {
  return (
    <div className="flex-1 bg-gradient-to-b from-[#000] to-[#533E31] bg-no-repeat py-[130px]">
      <div className="flex-1">
        {/* First Section */}
        <section className="container mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="mb-8 md:mb-0">
            <div className="hexagon overflow-hidden w-[200px] h-[210px] md:w-[533px] md:max-w-[533px] md:h-[553px] mx-auto relative">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000&auto=format&fit=crop"
                alt="Attila út 99"
                className="h-full w-full"
              />
            </div>
          </div>
          <div className="">
            <h2 className="text-3xl font-extrabold mb-4">Attila út 99</h2>
            <p className="mb-6 text-justify text-[30px]">
              A jelenleg az Attila út 99. szám alatt található épület 1938-ban
              épült, Györgyi Dénes műépítész tanár tervei alapján. Az épület
              megvásárlását követően a Budapest Ingatlan Fejlesztő Nyrt. (BIF)
              két kiváló építészt, Dékány Tibort és Hatvani Ádámot
              (SPORAARCHITECTS) bízta meg az ingatlan újragondolásával, hogy
              modern és elegáns formában születhessen újjá.
            </p>
            <button className="button-gradient cursor-pointer text-[#010101] font-extrabold w-[222px] h-[51px] text-[20px]">
              Bővebben
            </button>
          </div>
        </section>

        {/* Second Section */}
        <section className="container mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="">
            <h2 className="text-3xl font-extrabold mb-4">Dorothea Hotel</h2>
            <p className="mb-6 text-justify text-[30px]">
              Nagy öröm és megtiszteltetés volt számunkra, hogy a CODE Showroom
              partnereként ismét velük közösen dolgozhattunk egy kiemelkedő
              beruházáson Budapest szívében. Ezúttal a V. kerületben található,
              elegáns és történelmi sugárzó Dorothea Hotel projektjében vettünk
              részt, amely mind volumenében, mind pedig minőségében az egyik
              legnagyobb eddigi együttműködésünk volt
            </p>
            <button className="button-gradient cursor-pointer text-black font-medium py-3 w-[222px] h-[50px]">
              Bővebben
            </button>
          </div>
          <div className="mb-8 md:mb-0">
            <div className="hexagon overflow-hidden w-[533px] max-w-[533px] h-[553px] mx-auto relative">
              <img
                src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1000&auto=format&fit=crop"
                alt="Dorothea Hotel"
                className="h-full"
              />
            </div>
          </div>
        </section>

        {/* Third Section */}
        <section className="container mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="mb-8 md:mb-0">
            <div className="hexagon overflow-hidden w-[533px] max-w-[533px] h-[553px] mx-auto relative">
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop"
                alt="Luxury Interior"
                className="h-full"
              />
            </div>
          </div>
          <div className="">
            <h2 className="text-3xl font-extrabold mb-4">
              LOREM IPSUM DOLOR SIT
            </h2>
            <p className="mb-6 text-justify text-[30px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit
              amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt
            </p>
            <button className="button-gradient cursor-pointer text-black font-medium py-3 w-[222px] h-[50px]">
              Bővebben
            </button>
          </div>
        </section>

        {/* Fourth Section */}
        <section className="container mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="">
            <h2 className="text-3xl font-extrabold mb-4">
              LOREM IPSUM DOLOR SIT
            </h2>
            <p className="mb-6 text-justify text-[30px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit
              amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt
            </p>
            <button className="button-gradient cursor-pointer text-black font-medium py-3 w-[222px] h-[50px]">
              Bővebben
            </button>
          </div>
          <div className="mb-8 md:mb-0">
            <div className="hexagon overflow-hidden w-[533px] max-w-[533px] h-[553px] mx-auto relative">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1000&auto=format&fit=crop"
                alt="Luxury Architecture"
                className="h-full"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
