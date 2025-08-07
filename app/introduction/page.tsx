export default function Introduction() {
  return (
    <div className="flex-1 introduction-background text-white py-16">
      <h1 className="text-[48px] font-extrabold text-center mt-8 mx-auto">
        LOREM IPSUM DOLOR SIT
      </h1>
      {/* Introduction Section */}
      <div className="flex flex-col relative">
        <div className="py-6 flex flex-col md:flex-row gap-[58px] min-h-[700px] relative px-[100px]">
          <div className="flex items-center justify-center">
            <div className="hexagon w-[660px] h-full bg-[#9C826F]"></div>
          </div>
          <div className="flex flex-col justify-center space-y-4 mt-8 md:mt-0">
            <div className="space-y-6 mt-4">
              <p className="text-[32px] leading-none">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor
                in reprehenderit in voluptate velit esse cillum dolore eu fugiat
                nulla pariatur. Excepteur sint occaecat cupidatat non proident,
                sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
              <p className="text-[32px] leading-none">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 w-[75svw] h-[70px] line-reverse"></div>
      </div>

      {/* Bottom Content */}
      <div className="py-16 space-y-12 px-[180px]">
        <p className="text-[32px] ">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
          culpa qui officia deserunt mollit anim id est laborum.
        </p>
        <p className="text-[32px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
          culpa qui officia deserunt mollit anim id est laborum.
        </p>
      </div>
    </div>
  );
}
