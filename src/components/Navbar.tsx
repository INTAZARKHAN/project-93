"use client"
import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="bg-red-900 text-white p-4 shadow">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="font-bold text-lg">Global Food Crisis</h1>
        <div className="space-x-4">
          <Link href="/">Home</Link>
          <Link href="/causes">Causes</Link>
          <Link href="/impact">Impact</Link>
          <Link href="/solutions">Solutions</Link>
          <Link href="/future">Future</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  )
}
