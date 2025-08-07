"use client";
import { useState } from "react";
import Logo from "../Logo/Logo";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="relative bg-gradient-to-r from-[#634C3A] to-[#1A1511] z-10">
      <div className="flex h-[95px] px-4 md:pl-24 md:pr-10 items-center justify-between">
        <a href="/">
          <Logo />
        </a>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <div className="space-y-2">
            <span
              className={`block w-8 h-0.5 bg-white transition-transform duration-300 ${
                isMenuOpen ? "rotate-45 translate-y-2.5" : ""
              }`}
            ></span>
            <span
              className={`block w-8 h-0.5 bg-white transition-opacity duration-300 ${
                isMenuOpen ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`block w-8 h-0.5 bg-white transition-transform duration-300 ${
                isMenuOpen ? "-rotate-45 -translate-y-2.5" : ""
              }`}
            ></span>
          </div>
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 lg:gap-10 items-center font-normal text-white text-lg lg:text-[24px] leading-none tracking-normal">
          <li>
            <a href="/" className="hover:text-[#9C826F] transition-colors">
              Home
            </a>
          </li>
          <li>
            <a
              href="/introduction"
              className="hover:text-[#9C826F] transition-colors"
            >
              Bemutatkozás
            </a>
          </li>
          <li>
            <a
              href="/szolgaltatasok"
              className="hover:text-[#9C826F] transition-colors"
            >
              Szolgáltatások
            </a>
          </li>
          <li>
            <a
              href="/szaloldal"
              className="hover:text-[#9C826F] transition-colors"
            >
              Szaloldal
            </a>
          </li>
          <li>
            <a
              href="/blogpost"
              className="hover:text-[#9C826F] transition-colors"
            >
              Blogpost
            </a>
          </li>
          <li>
            <a
              href="/referenciak"
              className="hover:text-[#9C826F] transition-colors"
            >
              Referenciák
            </a>
          </li>
          <li>
            <a
              href="/referenciaaloldal"
              className="hover:text-[#9C826F] transition-colors"
            >
              Aloldal
            </a>
          </li>
          <li>
            <a
              href="/referenciaaloldal2"
              className="hover:text-[#9C826F] transition-colors"
            >
              Aloldal2
            </a>
          </li>
          <li>
            <a
              href="/kapcsolat"
              className="hover:text-[#9C826F] transition-colors"
            >
              Kapcsolat
            </a>
          </li>
          <li>
            <a href="/blog" className="hover:text-[#9C826F] transition-colors">
              Blog
            </a>
          </li>
          <li>
            <a href="/login" className="hover:text-[#9C826F] transition-colors">
              Login
            </a>
          </li>
          <div className="w-[60px] h-[60px] bg-none rounded-full border-2 border-white"></div>
        </ul>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute w-full bg-gradient-to-r from-[#634C3A] to-[#1A1511] transition-all duration-300 ${
          isMenuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        } overflow-hidden`}
      >
        <ul className="flex flex-col py-4 px-4 space-y-4 text-white text-xl">
          <li>
            <a
              href="#"
              className="block py-2 hover:text-[#9C826F] transition-colors"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="/introduction"
              className="block py-2 hover:text-[#9C826F] transition-colors"
            >
              Bemutatkozás
            </a>
          </li>
          <li>
            <a
              href="/szolgaltatasok"
              className="hover:text-[#9C826F] transition-colors"
            >
              Szolgáltatások
            </a>
          </li>
          <li>
            <a
              href="/blogpost"
              className="block py-2 hover:text-[#9C826F] transition-colors"
            >
              Blogpost
            </a>
          </li>
          <li>
            <a
              href="/referenciak"
              className="block py-2 hover:text-[#9C826F] transition-colors"
            >
              Referenciák
            </a>
          </li>
          <li>
            <a
              href="/referenciaaloldal"
              className="block py-2 hover:text-[#9C826F] transition-colors"
            >
              Aloldal
            </a>
          </li>
          <li>
            <a
              href="/kapcsolat"
              className="block py-2 hover:text-[#9C826F] transition-colors"
            >
              Kapcsolat
            </a>
          </li>
          <li>
            <a
              href="#"
              className="block py-2 hover:text-[#9C826F] transition-colors"
            >
              Blog
            </a>
          </li>
          <li>
            <a
              href="/login"
              className="block py-2 hover:text-[#9C826F] transition-colors"
            >
              Login
            </a>
          </li>
          <li>
            <div className="w-[60px] h-[60px] bg-none rounded-full border-2 border-white"></div>
          </li>
        </ul>
      </div>
    </nav>
  );
}
