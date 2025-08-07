export default function ReferenciaAloldal() {
  return (
    <div className="flex flex-col referencia-aloldal-background py-16">
      <div className="absolute top-[159px] left-0 w-[350px] h-[570px] bg-[#C89876] referencia-aloldal-first-section-polygon"></div>
      <div className="flex flex-col mx-auto gap-16 py-16 pr-20 pl-[520px]">
        <h1 className="text-[32px] font-extrabold text-justify">
          Dorothea Hotel
        </h1>
        <p className="text-[30px] text-justify text-white ">
          Nagy öröm és megtiszteltetés volt számunkra, hogy a CODE Showroom
          partnereként ismét velük közösen dolgozhattunk egy kiemelkedő
          beruházáson Budapest szívében. Ezúttal a V. kerületben található,
          eleganciát és történelmet sugárzó Dorothea Hotel projektjében vettünk
          részt, amely mind volumenében, mind pedig minőségében az egyik
          legnagyobb eddigi együttműködésünk volt
        </p>
      </div>
      <section className="min-h-[900px] flex flex-row gap-32 mt-24">
        <div className="flex flex-col justify-center gap-16 w-[43%] pl-20">
          <p className="text-[30px] text-justify leading-[100%]">
            A Dorothea Hotel különlegessége, hogy három különböző korban és
            stílusban épült épületet foglal magában, melyeket az elismert olasz
            építész és tervező, Piero Lissoni álmodott újra. A szálloda nevét
            Mária Dorottya Württembergi főhercegnőről kapta, az épületek pedig a
            Weber, Mahart és Münnich neveket viselik. A szálloda 216 elegáns
            vendégszobája és lakosztálya két dizájnkategóriában valósult meg:
            kortárs (Contemporary) és örökségi (Heritage).
          </p>
          <h2 className="text-[30px] font-semibold text-justify">
            Feladataink a projekt során
          </h2>
          <div className="text-[30px] text-justify leading-[100%]">
            Cégünk felelős volt a szálloda szobáinak, lakosztályainak és
            közösségi tereinek berendezéséért, amely magukba foglalták:
            <ul className="list-disc list-inside p-4">
              <li>a bútorok biztonságos szállítását,</li>
              <li>kicsomagolását,</li>
              <li>szakszerű összeszerelését,</li>
              <li>és rendeltetésszerű helyükre történő mozgatását.</li>
            </ul>
          </div>
        </div>
        <div className="w-[57%] referencia-aloldal-first-section overflow-hidden">
          <img
            src="images/referencia2/1.png"
            className="w-full h-full object-cover"
          ></img>
        </div>
      </section>
      <section className="min-h-[720px] flex flex-row gap-10">
        <div className="w-[57%]  referencia-aloldal-second-section relative">
          <img
            src="images/referencia2/2.png"
            className="w-full h-full object-cover"
          ></img>
        </div>
        <div className="flex flex-col justify-center gap-6 w-[43%] pr-20 max-w-[750px] py-16">
          <h2 className="text-[30px] font-semibold text-justify">
            A kihívások
          </h2>
          <div className="text-[30px] text-justify">
            Az épületben számos akadály tette izgalmassá a munkát:
            <ul className="list-disc list-inside p-4">
              <li>
                Antik bútorok, amelyek fokozott figyelmet és gondosságot
                igényeltek,
              </li>
              <li>
                Szűk lépcsőházak, amelyek gyakran kreatív megoldásokat
                követeltek,
              </li>
              <li>
                A nagy távolságok az épületekben és a liftek hiánya, mivel azok
                még nem voltak használatra hitelesítve.
              </li>
            </ul>
          </div>
          <p className="text-[30px] text-justify">
            A legnagyobb kihívást a nagyméretű és súlyos rusztikus
            étkezőasztalok okozták. Az egyik asztal a rendeltetési helyére
            vezető lépcsőházban egyszerűen nem fért el, így alternatív
            megoldásra volt szükség.
          </p>
        </div>
      </section>
      <section className="mt-[200px] relative">
        <div className="absolute right-0 -top-[150px]">
          <svg
            width="504"
            height="480"
            viewBox="0 0 504 480"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M144.135 2.11135L427.864 2.11138L569.671 240L427.864 477.889L144.135 477.889L2.32816 240L144.135 2.11135Z"
              stroke="url(#paint0_linear_133_36)"
              stroke-width="4"
            />
            <defs>
              <linearGradient
                id="paint0_linear_133_36"
                x1="3.63242e-05"
                y1="240"
                x2="572"
                y2="240"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#7C6A62" />
                <stop offset="0.52" stop-color="#EAB58F" />
                <stop offset="1" stop-color="#4D3325" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="px-20 min-h-[750px] overflow-visible">
          <div className="relative">
            <div className="relative w-[25.26vw] h-[750px] referencia-galeria-polygon ">
              <img
                src="images/referencia2/1a.png"
                className="h-full object-cover"
              />
            </div>
            <div className="absolute left-[22.26vw] top-0 w-[25.26vw] h-[750px] referencia-galeria-polygon z-20">
              <img
                src="images/referencia2/2a.png"
                className="h-full object-cover"
              />
            </div>
            <div className="absolute left-[44.52vw] top-0 w-[25.26vw] h-[750px] referencia-galeria-polygon  z-20">
              <img
                src="images/referencia2/3a.png"
                className="h-full object-cover"
              />
            </div>
            <div className="absolute left-[66.78vw] top-0 w-[25.26vw] h-[750px] referencia-galeria-polygon  z-20">
              <img
                src="images/referencia2/4a.png"
                className="h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
