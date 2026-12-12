import { useState } from "react";
import { Menu } from "lucide-react";
import { X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setOpen] = useState(false);

  return (
    <div className="wrapper relative z-40">
      {/* Desktop navigaton */}
      <div className="hidden absolute md:mt-5 md:grid w-full grid-cols-[1fr_auto_1fr] items-center text-lg">
        <nav className="left flex justify-end gap-5 mr-5">
          <a href="">Booking</a>
          <a href="">Lokale</a>
        </nav>
        <a href="/">
          <img
            src="./00_pi_dame.svg"
            alt=""
            className="relative flex items-center justify-center w-10 h-20"
          />
        </a>
        <nav className="right flex justify-start gap-5 ml-5">
          <a href="">Om oss</a>
          <a href="">Kontakter</a>
        </nav>
      </div>

      {/* Mobile navigation */}
      <div
        className={`md:hidden absolute w-full flex flex-col transition-colors duration-300 ${isOpen ? "bg-[#DC5C0A]" : "bg-transparent"} py-2`}
      >
        <button
          onClick={() => setOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Lukk meny" : "Åpne meny"}
          className="self-end p-3"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
        {isOpen && (
          <div className="flex flex-col w-full p-3">
            <a href="">Booking</a>
            <a href="">Lokale</a>
            <a href="">Om oss</a>
            <a href="">Kontakter</a>
          </div>
        )}
      </div>
    </div>
  );
}
