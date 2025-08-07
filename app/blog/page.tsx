export default function Blog() {
  return (
    <div className="blog-background">
      <main className="flex-1 container mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-white text-[64px] font-extrabold">BLOG</h1>
          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              className="input-shape w-[350px] bg-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-32 gap-y-16">
          {Array(9)
            .fill(null)
            .map((_, i) => (
              <div key={i} className="flex flex-col">
                <div className="bg-[#9c826f] aspect-square mb-4"></div>
                <h2 className="text-white text-[32px] font-extrabold text-center mb-2">
                  LOREM IPSUM
                  <br />
                  DOLOR SIT
                </h2>
                <p className="text-white text-[24px] text-justify">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud
                </p>
              </div>
            ))}
        </div>
      </main>
    </div>
  );
}
