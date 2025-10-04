"use client";
import { ThemeToggle } from "@/components/theme/theme-button";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MainNav() {
  const pathname = usePathname();
  const navList = (
    <>
      <li>
        <Link
          href={`/`}
          className={`${pathname === "/" ? "active" : ""} nav-item`}
        >
          Home
        </Link>
      </li>
      <li>
        <Link
          href={`/about`}
          className={`${pathname === "/about" ? "active" : ""} nav-item`}
        >
          About
        </Link>
      </li>
      <li>
        <Link
          href={`/portfolio`}
          className={`${pathname === "/portfolio" ? "active" : ""} nav-item`}
        >
          Portfolio
        </Link>
      </li>
      <li>
        <Link
          href={`/blog`}
          className={`${pathname === "/blog" ? "active" : ""} nav-item`}
        >
          Blog
        </Link>
      </li>
      <li>
        <Link
          href={`/contact`}
          className={`${pathname === "/contact" ? "active" : ""} nav-item`}
        >
          Contact
        </Link>
      </li>
    </>
  );
  return (
    <div className="bg-primary/10 backdrop-blur-sm">
      <div className="container">
        {/* Desktop navbar start  */}
        <div className="desk-nav py-3">
          <Link href={"/"}>
            <Image
              src={"/wn.png"}
              width={40}
              height={40}
              alt="Wahed Nur"
              className="rounded-full"
            />
          </Link>
          <ul className="flex items-center">{navList}</ul>
          <div className="right-nav">
            <ThemeToggle />
          </div>
        </div>
        {/* Desktop navbar end  */}
      </div>
    </div>
  );
}
