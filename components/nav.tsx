"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

const navItems = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
]

export function Nav() {
  const [active, setActive] = useState("")

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => item.href.substring(1))
      const current = sections.find((section) => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top >= 0 && rect.top <= 300
        }
        return false
      })
      if (current) setActive(current)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-background/80 backdrop-blur-md border border-border rounded-full hidden md:block">
      <ul className="flex items-center gap-8">
        {navItems.map((item) => (
          <li key={item.name}>
            <Link
              href={item.href}
              className={`text-sm font-medium transition-colors hover:text-foreground ${
                active === item.href.substring(1) ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
