import { useState } from 'react'
import { Menu, X, HeartPulse, ArrowUpRight } from 'lucide-react'

const links = [['Home', '#home'], ['About', '#about'], ['Services', '#services'], ['Doctors', '#doctors'], ['Contact', '#contact']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-slate-100/80 bg-white/90 backdrop-blur-xl">
      <div className="container-shell flex h-[76px] items-center justify-between">
        <a href="#home" className="flex items-center gap-3" aria-label="CarePlus Clinic home">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#e8f5ff] text-[#1677c8]"><HeartPulse size={25}/></span>
          <span><span className="block font-extrabold tracking-tight text-[#12344d]">CarePlus<span className="text-[#1680c9]">.</span></span><span className="block text-[10px] font-semibold tracking-[.18em] text-slate-400">CLINIC & WELLNESS</span></span>
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {links.map(([label, href]) => <a key={label} href={href} className="text-sm font-semibold text-slate-600 transition hover:text-[#1677c8]">{label}</a>)}
        </nav>
        <a href="#appointment" className="hidden items-center gap-2 rounded-full bg-[#1677c8] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-[#1166ad] md:flex">Book an appointment <ArrowUpRight size={16}/></a>
        <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-xl border border-slate-200 p-2 text-slate-700 md:hidden">{open ? <X/> : <Menu/>}</button>
      </div>
      {open && <nav className="border-t border-slate-100 bg-white px-5 py-4 md:hidden" aria-label="Mobile navigation">
        {links.map(([label, href]) => <a key={label} onClick={() => setOpen(false)} href={href} className="block rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50">{label}</a>)}
        <a onClick={() => setOpen(false)} href="#appointment" className="mt-2 block rounded-xl bg-[#1677c8] px-3 py-3 text-center text-sm font-bold text-white">Book an appointment</a>
      </nav>}
    </header>
  )
}
