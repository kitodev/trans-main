import HexagonIcon from "@/components/HexagonListStyle/HexaconIcon";

export default function Kapcsolat() {
  return (
    <div className="relative py-20">
      <div className="w-[90svw] md:w-[80svw] h-[70px] line absolute"></div>
      <main className="container flex mx-auto py-32 relative px-4 md:px-0">
        <div className="relative">
          <div className="space-y-8 max-w-[50vw] 2xl:max-w-[900px]">
            <h1 className="text-[48px] font-extrabold">LOREM IPSUM</h1>

            <p className="text-[32px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>

            <div className="space-y-6 pt-8 pl-8">
              <ul className="space-y-6">
                <li className="flex items-center gap-4">
                  <div className="text-[#9c826f]">
                    <HexagonIcon />
                  </div>
                  <span className="text-[32px] text-justify uppercase font-extrabold">
                    LOREM IPSUM DOLOR SIT AMET
                  </span>
                </li>
                <li className="flex items-center gap-4">
                  <div className="text-[#9c826f]">
                    <HexagonIcon />
                  </div>
                  <span className="text-[32px] text-justify uppercase font-extrabold">
                    CONSECTETUR ADIPISCING ELIT,
                  </span>
                </li>
                <li className="flex items-center gap-4">
                  <div className="text-[#9c826f]">
                    <HexagonIcon />
                  </div>
                  <span className="text-[32px] text-justify uppercase font-extrabold">
                    ED DO EIUSMOD TEMPOR INCIDIDUNT
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <div className="absolute hidden md:block top-[15%] right-[0%]">
        <div className="hexagon-contact w-[612px] h-[590px] bg-[#9C826F] relative overflow-visible"></div>
        <div className="absolute bottom-[60px] -left-[200px]">
          <svg
            width="510"
            height="221"
            viewBox="0 0 510 221"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M442.307 219L67.6943 219L2.33496 110.5L67.6943 1.99998L442.307 2L507.666 110.5L442.307 219Z"
              stroke="url(#paint0_linear_27_417)"
              stroke-width="4"
            />
            <defs>
              <linearGradient
                id="paint0_linear_27_417"
                x1="510"
                y1="110.5"
                x2="243.746"
                y2="110.5"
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
    </div>
  );
}
