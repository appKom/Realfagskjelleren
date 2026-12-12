import { useState } from "react";
import { Menu, X } from "lucide-react";
import piDame from "/00_pi_dame.svg";

const navLinks = [
  { label: "Booking", href: "/bookinginfo" },
  { label: "Lokale", href: "/lokale" },
  { label: "Om oss", href: "/om-oss" },
  { label: "Kontakter", href: "/kontakter" },
];

function DesktopNav() {
  return (
    <nav className="absolute hidden w-full grid-cols-[1fr_auto_1fr] items-center text-lg md:mt-5 md:grid">
      <div className="mr-5 flex justify-end gap-5">
        {navLinks.slice(0, 2).map(({ label, href }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </div>
      <a href="/">
        <img
          src={piDame}
          alt="Realfagskjelleren – forsiden"
          className="h-20 w-10 transition-transform duration-300
            ease-out hover:scale-110 hover:-rotate-6
            motion-reduce:transition-none"
        />
      </a>
      <div className="ml-5 flex justify-start gap-5">
        {navLinks.slice(2).map(({ label, href }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}

function MobileNav() {
  const [isOpen, setOpen] = useState(false);

  return (
    <nav
      className={`absolute flex w-full flex-col py-2 transition-colors duration-300 md:hidden ${
        isOpen
          ? "bg-[#DC5C0A]/85 backdrop-blur-md"
          : "bg-transparent backdrop-blur-none"
      }`}
    >
      <div className="relative flex items-center justify-end">
        <img
          src={piDame}
          alt=""
          className={`absolute left-1/2 -translate-x-1/2 h-10 w-auto transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}
        />
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Lukk meny" : "Åpne meny"}
          className="p-3"
        >
          <div className="relative size-6">
            <Menu
              aria-hidden="true"
              className={`absolute inset-0 transition-all duration-300
              motion-reduce:transition-none ${
                isOpen
                  ? "rotate-90 scale-50 opacity-0"
                  : "rotate-0 scale-100 opacity-100"
              }`}
            />
            <X
              aria-hidden="true"
              className={`absolute inset-0 transition-all duration-300
            motion-reduce:transition-none ${
              isOpen
                ? "rotate-0 scale-100 opacity-100"
                : "-rotate-90 scale-50 opacity-0"
            }`}
            />
          </div>
        </button>
      </div>

      <div
        id="mobile-menu"
        inert={!isOpen}
        className={`grid transition-all duration-300 ease-out
          motion-reduce:transition-none ${
            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col gap-3 p-3">
            {navLinks.map(({ label, href }) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default function Navbar() {
  return (
    <header className="relative z-40">
      <DesktopNav />
      <MobileNav />
    </header>
  );
}
