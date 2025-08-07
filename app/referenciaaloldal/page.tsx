export default function ReferenciaAloldal() {
  return (
    <div className="flex flex-col referencia-aloldal-background py-16">
      <div className="absolute top-[159px] left-0 w-[350px] h-[570px] bg-[#C89876] referencia-aloldal-first-section-polygon"></div>
      <div className="relative">
        <div className="flex flex-col mx-auto gap-16 py-16 pr-20 justify-center items-center">
          <h1 className="text-[32px] font-extrabold text-center">
            Attila út 99
          </h1>
          <p className="text-[30px] text-justify text-white max-w-[884px]">
            A jelenleg az Attila út 99. szám alatt található épület 1938-ban
            épült, Györgyi Dénes műépítész tanár tervei alapján. Az épület
            megvásárlását követően a Budapest Ingatlan Fejlesztő Nyrt. (BIF) két
            kiváló építészt, Dékány Tibort és Hatvani Ádámot (SPORAARCHITECTS)
            bízta meg az ingatlan újragondolásával, hogy modern és elegáns
            formában születhessen újjá.
          </p>
        </div>
        <div className="absolute right-0 top-0">
          <svg
            width="371"
            height="480"
            viewBox="0 0 371 480"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M144.135 2.11141L427.864 2.11145L569.671 240L427.864 477.889L144.135 477.889L2.32816 240L144.135 2.11141Z"
              stroke="url(#paint0_linear_24_316)"
              stroke-width="4"
            />
            <defs>
              <linearGradient
                id="paint0_linear_24_316"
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
      </div>

      <section className="min-h-[900px] flex flex-row gap-32 mt-24">
        <div className="flex flex-col justify-center gap-16 w-[43%] pl-20">
          <h2 className="text-[30px] font-semibold text-justify">
            Egy különleges feladat kezdete
          </h2>
          <p className="text-[30px] text-justify">
            2020-ban kaptunk megkeresést a BIF-től, hogy a 16 lakással
            rendelkező épület bútorainak és háztartási gépeinek szállítására,
            valamint elhelyezésére keresnek partnert. A helyszíni bejárás során
            szembesültünk a projekt jelentette kihívásokkal, amelyek olyan
            komplex, egyedi megoldásokat igényeltek, amelyek miatt több
            szállítmányozó cég is visszalépett a feladattól.
          </p>
        </div>
        <div className="w-[57%]  referencia-aloldal-first-section overflow-hidden">
          <img
            src="images/referencia/1.png"
            className="w-full h-full object-cover"
          ></img>
        </div>
      </section>
      <section className="min-h-[720px] flex flex-row gap-10">
        <div className="w-[57%]  referencia-aloldal-second-section">
          <img
            src="images/referencia/2.png"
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
      <section>
        <div className="flex flex-col px-[100px] py-16">
          <h2 className="text-[30px] font-semibold text-justify">
            Kreatív megoldások
          </h2>
          <div className="text-[30px] text-justify">
            A daruzás elsőre szóba került, de a kisebb ablak méretei ezt
            kizárták, míg a nagyobb ablak kibontása komoly költséggel és
            időveszteséggel járt volna. Ekkor született meg a kreatív ötlet: az
            asztallapot egy szomszédos lakás teraszáról juttattuk a rendeltetési
            helyére.
            <ul className="list-disc list-inside p-4">
              <li>
                A Logodi utca felőli lépcsőházon keresztül az asztalt egy olyan
                lakásba szállítottuk, amelynek terasza szomszédos volt a célzott
                lakás teraszával.
              </li>
              <li>
                Két terasz korlátja közé egy 4 méteres pallót rögzítettünk,
                amelyen az asztallap biztonságosan átcsúsztatható volt.
              </li>
            </ul>
            Ez a kreatív megoldás nemcsak időt és energiát spórolt, hanem egy
            esetleges költséges daruzástól is megkímélte a megrendelőt.
          </div>
          <h2 className="text-[30px] font-semibold text-justify mt-16">
            Sikeres együttműködés
          </h2>
          <p className="text-[30px] text-justify">
            A projekt végül zökkenőmentesen és hibátlanul zárult, amely azóta is
            alapja a Leader Trans Kft. és a BIF közötti szoros és gyümölcsöző
            együttműködésnek. Büszkék vagyunk arra, hogy szakmai
            hozzáállásunkkal és kreatív megoldásainkkal hozzá tudtunk járulni
            ehhez a kiemelkedő beruházáshoz.
          </p>
        </div>
      </section>
      <section className="px-20 min-h-[750px] overflow-visible">
        <div className="relative">
          <div className="relative w-[25.26vw] h-[750px] referencia-galeria-polygon ">
            <img
              src="images/referencia/1a.png"
              className="h-full object-cover"
            />
          </div>
          <div className="absolute left-[22.26vw] top-0 w-[25.26vw] h-[750px] referencia-galeria-polygon  z-20">
            <img
              src="images/referencia/2a.png"
              className="h-full object-cover"
            />
          </div>
          <div className="absolute left-[44.52vw] top-0 w-[25.26vw] h-[750px] referencia-galeria-polygon z-20">
            <img
              src="images/referencia/3a.png"
              className="h-full object-cover"
            />
          </div>
          <div className="absolute left-[66.78vw] top-0 w-[25.26vw] h-[750px] referencia-galeria-polygon z-20">
            <img
              src="images/referencia/4a.png"
              className="h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
