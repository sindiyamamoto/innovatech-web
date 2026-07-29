import Image from "next/image";
import Link from "next/link";
import { Navlink, NavlinkType } from "./navlink";
import { Button } from "./button";
import { MobileMenu } from "./mobile-menu";

const links: NavlinkType[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Quem Somos",
    href: "/quem-somos",
  },
  {
    label: "Produtos",
    href: "/produtos",
  },
  {
    label: "Serviços",
    href: "/servicos",
  },
  {
    label: "Fale Conosco",
    href: "/fale-conosco",
  },
  {
    label: "Mapa",
    href: "/mapa",
  },
];

export function Navbar() {
  return (
    <header className="w-full bg-background sticky top-0 left-0 border-b border-muted shadow-sm">
      <div className="mx-auto px-5 xl:max-w-7xl py-4 w-full flex items-center justify-between">
        <Link href="/">
          <Image
            src="/innovatech_logo.png"
            alt="Innovatech Telecom logo"
            width={228}
            height={40}
            className="w-64"
          />
        </Link>

        <nav className="hidden xl:block">
          <ul className="w-full flex items-center gap-5">
            {links.map((link) => (
              <Navlink key={link.label} link={link}/>
            ))}

            <Link href="/fale-conosco">
              <Button variant="primary" size={"default"}>Solicitar Contato</Button>
            </Link>
          </ul>
        </nav>

        <nav className="xl:hidden">
          <MobileMenu links={links}/>
        </nav>
      </div>
    </header>
  );
}
