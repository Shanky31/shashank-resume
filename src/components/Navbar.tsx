import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/resume';

const NAV_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0b0d14]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#"
          className="text-[16px] font-semibold tracking-tight text-[#eef0f5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] rounded"
        >
          {PROFILE.name}
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150 ease-unslop focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] rounded"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex h-9 items-center justify-center rounded-lg bg-[#eef0f5] px-4 text-[14px] font-medium text-[#0b0d14] hover:bg-[#dce0ea] active:scale-[0.98] transition-[background-color,transform] duration-150 ease-unslop focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
          >
            Get in touch
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#1a1e28] border border-white/[0.08] text-[#eef0f5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
        >
          {open ? (
            <X className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <Menu className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#11141c] px-6 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-[14px] text-[#a3a9b8] hover:text-[#eef0f5]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex h-10 w-full items-center justify-center rounded-lg bg-[#eef0f5] px-4 text-[14px] font-medium text-[#0b0d14]"
          >
            Get in touch
          </a>
        </div>
      )}
    </header>
  );
}
