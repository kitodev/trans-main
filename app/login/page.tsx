export default function Login() {
  return (
    <div className="flex min-h-[100svh] justify-center items-center bg-gradient-to-r from-[#604837] via-[#000000] to-[#604837]">
      <div className="login-polygon-container login-polygon-shape">
        <div className="login-polygon-border login-polygon-shape" />
        <div className="login-polygon-inner login-polygon-shape flex items-center justify-between py-18 flex-col">
          <h1 className="text-white text-[40px] font-extrabold">LOREM IPSUM</h1>

          <form className="flex flex-col gap-4 items-center">
            <input type="text" className="input-shape bg-white" />
            <input type="password" className="input-shape bg-white" />
            <p className="text-white text-[16px] font-medium">
              Lorem ipsum dolor sit amet
            </p>
            <button type="submit" className="button-gradient cursor-pointer">
              Bejelentkezés
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
