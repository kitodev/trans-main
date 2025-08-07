export default function BlogPost() {
  return (
    <div className="flex flex-col">
      <div className="bg-[#4E4137] h-[570px]"></div>
      <div className="blogpost-line h-[55px]"></div>
      <div className="flex flex-col blogpost-background px-[160px]">
        <h1 className="font-extrabold text-[48px] text-white text-center mt-[90px]">
          LOREM IPSUM DOLOR SIT
        </h1>
        <div className="flex flex-row gap-12 min-h-[420px] mt-[120px] mb-14">
          <div className="flex flex-row gap-20">
            <div className="w-[390px] h-[350px] bg-[#9C826F]"></div>
            <div className="w-[390px] h-[350px] bg-[#9C826F]"></div>
          </div>
          <p
            className="text-[32px] text-white font-inter"
            style={{ lineHeight: "100%" }}
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
          </p>
        </div>
        <div className="flex flex-col gap-12">
          {" "}
          <p className="text-[32px] text-white">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
          </p>
          <p className="text-[32px] text-white">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
          </p>
          <p className="text-[32px] text-white">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
          </p>
        </div>
        <div className="carousel-container mt-[100px] items-center pb-[190px]">
          <div className="carousel-content">
            <div className="carousel-item">
              <div className="placeholder-image relative">
                <div className="absolute -left-32 top-[50%] translate-y-[-50%]">
                  <svg
                    width="63"
                    height="77"
                    viewBox="0 0 63 77"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0 38.5L26.1509 0H63L34.0312 38.5L63 77H26.1509L0 38.5Z"
                      fill="url(#paint0_linear_24_320)"
                    />
                    <defs>
                      <linearGradient
                        id="paint0_linear_24_320"
                        x1="0"
                        y1="38.5"
                        x2="63"
                        y2="39.0964"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stop-color="#EAB48E" />
                        <stop offset="1" stop-color="#422A1A" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
              <h3 className="item-title">Lorem ipsum dolor sit</h3>
              <p className="item-content">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud
              </p>
            </div>

            <div className="carousel-item">
              <div className="placeholder-image"></div>
              <h3 className="item-title">Lorem ipsum dolor sit</h3>
              <p className="item-content">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud
              </p>
            </div>

            <div className="carousel-item">
              <div className="placeholder-image relative">
                <div className="absolute -right-32 top-[50%] translate-y-[-50%]">
                  <svg
                    width="63"
                    height="77"
                    viewBox="0 0 63 77"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M63 38.5L36.8491 77L0 77L28.9688 38.5L6.73155e-06 -5.50763e-06L36.8491 -2.28619e-06L63 38.5Z"
                      fill="url(#paint0_linear_27_322)"
                    />
                    <defs>
                      <linearGradient
                        id="paint0_linear_27_322"
                        x1="63"
                        y1="38.5"
                        x2="4.20759e-05"
                        y2="37.9036"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stop-color="#EAB48E" />
                        <stop offset="1" stop-color="#422A1A" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
              <h3 className="item-title">Lorem ipsum dolor sit</h3>
              <p className="item-content">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
