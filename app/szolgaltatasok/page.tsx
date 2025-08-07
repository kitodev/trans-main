export default function Szolgaltatasok() {
  return (
    <section
      className="relative"
      style={{
        background: "linear-gradient(180deg, #000000 0%, #644B39 100%)",
      }}
    >
      <div className="absolute top-28 left-0 w-[30vw] szolgaltatas-line h-[67px] bg-[#4E4137] z-0"></div>
      <div className="flex items-center justify-center max-w-[1200px] mx-auto min-h-[1100px] pb-80 relative">
        <div className="relative flex">
          <div className="hexagon w-[320px] h-[320px] bg-[#4E4137]"></div>
          <div className="hexagon absolute -left-[384px] -top-[58px] w-[405px] h-[420px] bg-[#4E4137] z-10"></div>
          <div className="absolute -left-[444px] top-[28px] z-0">
            <svg
              width="317"
              height="378"
              viewBox="0 0 317 378"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M315.05 95.3496V282.649L158.5 376.252L1.9502 282.649V95.3496L158.5 1.74707L315.05 95.3496Z"
                stroke="url(#paint0_linear_77_13)"
                stroke-width="3"
              />
              <defs>
                <linearGradient
                  id="paint0_linear_77_13"
                  x1="158.5"
                  y1="0"
                  x2="158.5"
                  y2="378"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="#DEAB87" />
                  <stop offset="1" stop-color="#4D3325" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="hexagon absolute -right-[430px] -top-[115px] w-[457px] h-[472px] bg-[#4E4137] z-10"></div>
          <div className="absolute -right-[450px] -top-[130px] z-20">
            <svg
              width="247"
              height="295"
              viewBox="0 0 247 295"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M245.408 74.5996V220.399L123.5 293.253L1.5918 220.399V74.5996L123.5 1.74609L245.408 74.5996Z"
                stroke="url(#paint0_linear_77_14)"
                stroke-width="3"
              />
              <defs>
                <linearGradient
                  id="paint0_linear_77_14"
                  x1="123.5"
                  y1="0"
                  x2="123.5"
                  y2="295"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="#DEAB87" />
                  <stop offset="1" stop-color="#4D3325" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="hexagon absolute -left-[115px] top-[288px] w-[235px] h-[243px] bg-[#4E4137] z-10"></div>
          <div className="hexagon absolute -right-[230px] top-[288px] w-[449px] h-[463px] bg-[#4E4137] z-10"></div>
        </div>
      </div>
      <div className="absolute top-[50%] -translate-y-1/2 right-0 w-[28vw] szolgaltatas-line-reverse h-[67px] bg-[#4E4137] z-0"></div>
      <h1 className="absolute bottom-[100px] left-[100px] text-[48px] font-extrabold uppercase">
        Szolgáltatások
      </h1>
    </section>
  );
}
