import { useState, useEffect } from "react";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = (
    <>
      <li>
        <a
          href="#about"
          className="block py-2 md:py-[20px] hover:text-red-700 transition-colors duration-200"
          onClick={() => setMenuOpen(false)}
        >
          About
        </a>
      </li>
      <li>
        <a
          href="#skills"
          className="block py-2 md:py-[20px] hover:text-red-700 transition-colors duration-200"
          onClick={() => setMenuOpen(false)}
        >
          Skills
        </a>
      </li>
      <li>
        <a
          href="#portfolio"
          className="block py-2 md:py-[20px] hover:text-red-700 transition-colors duration-200"
          onClick={() => setMenuOpen(false)}
        >
          Portfolio
        </a>
      </li>
      <li>
        <a
          href="#contacts"
          className="block py-2 md:py-[20px] hover:text-red-700 transition-colors duration-200"
          onClick={() => setMenuOpen(false)}
        >
          Contacts
        </a>
      </li>
    </>
  );

  return (
    <header
      className={`w-full sticky top-0 z-50 bg-white/80 backdrop-blur-md transition-all duration-300 ${
        scrolled ? "py-[6px] shadow-lg" : "py-[11px]"
      }`}
    >
      <div className="max-w-[1250px] mx-auto">
        <div className="flex items-center justify-between h-16 relative px-[15px]">
          <a
            href="/"
            className="h-12 w-12 sm:h-16 sm:w-16 text-black hover:text-red-700 transition-colors duration-200 flex items-center justify-center"
          >
            <svg
              viewBox="0 0 64 64"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M45.6001 34.7586C45.6001 33.6157 44.5258 32.6896 43.2001 32.6896H20.8C19.4743 32.6896 18.4 33.6157 18.4 34.7586V51.3103C18.4 51.6909 18.7586 52 19.2 52H44.8001C45.2415 52 45.6001 51.6909 45.6001 51.3103V34.7586ZM32.8412 37.9889L29.6412 46.2647C29.5019 46.6256 29.7283 47.0166 30.1476 47.1372C30.5662 47.2573 31.0198 47.0621 31.1597 46.7007L34.3597 38.4248C34.499 38.064 34.2726 37.6729 33.8533 37.5523C33.4347 37.4322 32.9812 37.6274 32.8412 37.9889ZM27.8658 46.1L24.9619 42.3447L27.8658 38.5895C28.1105 38.2723 28.0115 37.8441 27.6444 37.6328C27.2765 37.4219 26.7797 37.5072 26.5347 37.8237L23.3347 41.9617C23.1554 42.1935 23.1554 42.4955 23.3347 42.7271L26.5347 46.865C26.7794 47.1815 27.2761 47.2671 27.6444 47.0559C28.0115 46.845 28.1108 46.4167 27.8658 46.0993V46.1ZM37.4658 46.8654L40.6658 42.7275C40.8451 42.4956 40.8451 42.1936 40.6658 41.9621L37.4658 37.8241C37.2212 37.5076 36.7244 37.422 36.3562 37.6333C35.989 37.8442 35.8897 38.2724 36.1347 38.5899L39.0387 42.3451L36.1347 46.1004C35.8901 46.4175 35.989 46.8458 36.3562 47.057C36.724 47.2679 37.2208 47.1826 37.4658 46.8661V46.8654Z"
              />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M43.2 21.6552C43.2 26.9877 38.1857 31.3103 32 31.3103C25.8143 31.3103 20.8 26.9877 20.8 21.6552C20.8 16.3227 25.8143 12 32 12C38.1857 12 43.2 16.3227 43.2 21.6552Z"
              />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M16.8 39.2126C13.8104 42.4657 12 46.692 12 51.3103C12 51.6909 12.3586 52 12.8 52H16.9368C16.8478 51.7842 16.8 51.5523 16.8 51.3103V39.2126Z"
              />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M47.2 39.2126V51.3103C47.2 51.5523 47.1522 51.7842 47.0632 52H51.2C51.6414 52 52 51.6909 52 51.3103C52 46.6918 50.1896 42.4654 47.2 39.2126Z"
              />
            </svg>
          </a>

          {/* Desktop navigation */}
          <nav className="hidden md:block">
            <ul className="flex items-center gap-10 text-black">{navLinks}</ul>
          </nav>

          {/* Empty spacer for centering on desktop */}
          <div className="hidden md:block h-12 w-12 sm:h-16 sm:w-16" />

          {/* Burger button (mobile) */}
          <button
            type="button"
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-black hover:bg-gray-100 transition"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            <span className="sr-only">Toggle navigation</span>
            <div className="space-y-1.5">
              <span
                className={`block h-[2px] w-5 bg-black transition-transform ${
                  menuOpen ? "translate-y-[5px] rotate-45" : ""
                }`}
              ></span>
              <span
                className={`block h-[2px] w-5 bg-black transition-opacity ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`}
              ></span>
              <span
                className={`block h-[2px] w-5 bg-black transition-transform ${
                  menuOpen ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              ></span>
            </div>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <nav className="md:hidden px-[15px] pb-3">
            <ul className="flex flex-col gap-1 text-black border-t border-gray-200 pt-2">
              {navLinks}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;