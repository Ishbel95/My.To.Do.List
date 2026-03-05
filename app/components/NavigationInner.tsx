"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { navigationLinks } from "../data/contentData";
export default function NavigationInner() {
  const currentPath = usePathname();
  return navigationLinks.map(({ name, href, text }) => (
    <Link
      key={name}
      href={href}
      className={clsx(" p-5 bg-green-700", {
        "bg-red-900": currentPath === href,
      })}
    >
      {text}
    </Link>
  ));
}
