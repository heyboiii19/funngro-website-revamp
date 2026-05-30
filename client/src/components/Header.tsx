import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <nav className="container flex items-center justify-between py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-display font-bold text-lg">F</span>
          </div>
          <span className="font-display font-bold text-xl text-slate-900 hidden sm:inline">
            Funngro
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-slate-700 hover:text-emerald-600 transition-colors">
            Home
          </Link>
          <Link href="/teen" className="text-slate-700 hover:text-emerald-600 transition-colors">
            For Teens
          </Link>
          <Link href="/brands" className="text-slate-700 hover:text-emerald-600 transition-colors">
            For Brands
          </Link>
          <a
            href="https://play.google.com/store/apps/details?id=com.wishbanc.funngro"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors font-medium"
          >
            Download App
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="container py-4 flex flex-col gap-4">
            <Link href="/" className="text-slate-700 hover:text-emerald-600 transition-colors">
              Home
            </Link>
            <Link href="/teen" className="text-slate-700 hover:text-emerald-600 transition-colors">
              For Teens
            </Link>
            <Link href="/brands" className="text-slate-700 hover:text-emerald-600 transition-colors">
              For Brands
            </Link>
            <a
              href="https://play.google.com/store/apps/details?id=com.wishbanc.funngro"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors font-medium text-center"
            >
              Download App
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
