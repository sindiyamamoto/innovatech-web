"use client";

import * as React from "react";
import { Button } from "./button";
import { NavlinkType } from "./navlink";
import { AnimatedMenuIcon } from "./animated-menu-icon";
import Link from "next/link";

interface MobileMenuProps {
  links: NavlinkType[];
}

export function MobileMenu({ links }: MobileMenuProps) {
  const [open, setOpen] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);

  // fecha ao clicar fora do menu
  React.useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <div ref={menuRef} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        className="bg-primary text-primary-foreground p-2.5 rounded-md hover:bg-primary/80 transition-colors flex items-center justify-start"
      >
        <AnimatedMenuIcon open={open} />
      </button>

      <nav
        className={`absolute right-4 top-full mt-2 w-64 rounded-xl bg-zinc-50 shadow-xl p-4 z-50 origin-top-right transition-all duration-200 ${
          open
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                onClick={() => setOpen(false)}
                className="block py-3 font-bold text-secondary text-lg hover:text-primary transition-colors"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <Link href="/fale-conosco" className="w-full mt-3">
          <Button variant="primary" size={"default"}>Solicitar Contato</Button>
        </Link>
      </nav>
    </div>
  );
}
