import Link from "next/link";

export type NavlinkType = { label: string; href: string }

interface NavlinkProps {
  link: NavlinkType
}

export function Navlink({ link }: NavlinkProps) {
  return (
    <li className="p-2.5 group">
      <Link href={link.href} className="text-xl group-hover:text-primary group-hover:underline underline-offset-3">
        {link.label}
      </Link>
    </li>
  )
}
