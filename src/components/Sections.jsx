import { motion } from 'framer-motion'
import {
  ArrowRight, ArrowUpRight, HeartPulse, Smile, Sparkles, Baby, Activity,
  Stethoscope, ShieldCheck, Clock3, Users, CalendarCheck, MapPin, Phone,
  CheckCircle2, Quote
} from 'lucide-react'
import { clinic, services } from '../data/clinicData.js'

const iconMap = { 'heart-pulse': HeartPulse, smile: Smile, sparkles: Sparkles, baby: Baby, activity: Activity, stethoscope: Stethoscope }

export function Hero() {
  return (
    <section id="home" className="hero-grid overflow-hidden">
      <div className="container-shell grid min-h-[650px] items-center gap-12 py-16 lg:grid-cols-[1.02fr_.98fr] lg:py-20">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-xs font-bold text-[#1677c8]"><span className="h-2 w-2 rounded-full bg-emerald-400"/> YOUR HEALTH, OUR PRIORITY</div>
          <h1 className="max-w-[650px] text-[clamp(2.8rem,6vw,5.25rem)] font-extrabold leading-[1.06] tracking-[-.055em] text-[#12344d]">Care that puts <span className="text-[#1680c9]">you first.</span></h1>
          <p className="mt-7 max-w-[510px] text-lg leading-8 text-slate-600">Thoughtful, accessible healthcare for every stage of life. Meet a team that listens, guides and cares — every step of the way.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#appointment" className="inline-flex items-center gap-3 rounded-full bg-[#1677c8] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-blue-200 transition hover:-translate-y-1">Schedule a visit <ArrowUpRight size={17}/></a>
            <a href="#services" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-[#12344d] transition hover:border-blue-300">Explore services <ArrowRight size={16}/></a>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm font-semibold text-slate-500"><span className="flex items-center gap-2"><ShieldCheck className="text-emerald-500" size={18}/> Patient-first approach</span><span className="flex items-center gap-2"><Clock3 className="text-[#1680c9]" size={18}/> Convenient hours</span></div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7 }} className="relative mx-auto w-full max-w-[540px]">
          <div className="absolute -left-5 top-12 h-32 w-32 rounded-full bg-[#ccefe7] blur-2xl"/>
          <div className="relative overflow-hidden rounded-[34px] border-[10px] border-white shadow-2xl shadow-blue-100"><img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1100&q=85" alt="Doctor in a bright modern clinic" className="h-[480px] w-full object-cover object-center"/></div>
          <div className="absolute -bottom-6 -left-5 flex items-center gap-3 rounded-2xl border border-white bg-white p-4 shadow-xl sm:left-[-35px]"><span className="grid h-12 w-12 place-items-center rounded-xl bg-[#e7f7f2] text-emerald-600"><HeartPulse size={25}/></span><span><b className="block text-sm text-[#12344d]">Care with compassion</b><small className="text-slate-500">Your wellbeing matters</small></span></div>
          <div className="absolute -right-3 top-10 rounded-2xl bg-[#12344d] px-5 py-4 text-white shadow-xl sm:-right-5"><b className="block text-2xl">360°</b><span className="text-xs text-blue-100">Whole-person care</span></div>
        </motion.div>
      </div>
    </section>
  )
}

export function TrustStrip() {
  const items = [[Users, 'Personal attention', 'Care built around you'], [ShieldCheck, 'Trusted approach', 'Clear and thoughtful guidance'], [CalendarCheck, 'Easy appointments', 'Plan a visit with ease']]
  return <div className="relative z-10 -mt-1 grid gap-3 rounded-3xl border border-slate-100 bg-white p-5 shadow-xl shadow-slate-200/50 md:grid-cols-3 md:p-7">{items.map(([Icon, title, sub]) => <div key={title} className="flex items-center gap-4 px-2 py-2"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#edf7ff] text-[#1677c8]"><Icon size={22}/></span><span><b className="block text-sm text-[#12344d]">{title}</b><small className="text-slate-500">{sub}</small></span></div>)}</div>
}

export function About() {
  return (
    <section id="about" className="section-pad"><div className="container-shell grid items-center gap-14 lg:grid-cols-2">
      <div className="relative"><img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85" alt="Healthcare professional consulting a patient" className="h-[440px] w-full rounded-[30px] object-cover"/><div className="absolute -bottom-6 right-5 max-w-[220px] rounded-2xl bg-[#12344d] p-5 text-white shadow-xl"><p className="text-sm leading-6 text-blue-100">A welcoming space focused on comfort, clarity and better health.</p></div></div>
      <div><p className="eyebrow">A little about us</p><h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-[#12344d] sm:text-5xl">Healthcare should feel <span className="text-[#1680c9]">personal.</span></h2><p className="mt-6 leading-8 text-slate-600">At CarePlus Clinic, we believe good healthcare starts with listening. Our care model brings essential services together in one welcoming place, helping individuals and families make informed decisions about their health.</p><p className="mt-4 leading-8 text-slate-600">From preventive visits to specialist consultations, our focus is on respectful communication, practical guidance and care that considers the whole person.</p><div className="mt-8 grid grid-cols-2 gap-4">{['Patient-first care','Clear communication','Convenient access','Family-friendly approach'].map(t=><div key={t} className="flex items-center gap-2 text-sm font-bold text-[#23465e]"><CheckCircle2 size={17} className="shrink-0 text-emerald-500"/>{t}</div>)}</div></div>
    </div></section>
  )
}

export function Services() {
  return (
    <section id="services" className="section-pad bg-[#eff7fc]"><div className="container-shell">
      <div className="mx-auto max-w-2xl text-center"><p className="eyebrow">What we offer</p><h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#12344d] sm:text-5xl">Care for your <span className="text-[#1680c9]">everyday health.</span></h2><p className="mt-5 leading-7 text-slate-600">A connected approach to essential healthcare, designed around the needs of individuals and families.</p></div>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{services.map((service, i) => { const Icon = iconMap[service.icon]; return <motion.article key={service.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .06 }} className="group rounded-3xl border border-white bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#eaf5fd] text-[#1677c8] transition group-hover:bg-[#1677c8] group-hover:text-white"><Icon size={25}/></span><h3 className="mt-6 text-xl font-extrabold text-[#12344d]">{service.title}</h3><p className="mt-3 min-h-[56px] text-sm leading-6 text-slate-500">{service.description}</p><a href="#appointment" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#1677c8]">Enquire now <ArrowUpRight size={15}/></a></motion.article> })}</div>
    </div></section>
  )
}

export function Doctors() {
  const doctors = [
    ['Dr. Ananya Raj', 'General Physician', 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=700&q=85'],
    ['Dr. Rahul Menon', 'Dental Consultant', 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=85'],
    ['Dr. Meera Nair', 'Skin & Wellness Consultant', 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=700&q=85'],
  ]
  return (
    <section id="doctors" className="section-pad"><div className="container-shell">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="eyebrow">Meet the team</p><h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#12344d] sm:text-5xl">People behind <span className="text-[#1680c9]">your care.</span></h2></div><p className="max-w-md leading-7 text-slate-500">A friendly, approachable team committed to listening and helping you navigate your health.</p></div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{doctors.map(([name, role, img]) => <article key={name} className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm"><img src={img} alt="Healthcare professional portrait" className="h-[310px] w-full object-cover object-top"/><div className="p-6"><h3 className="text-xl font-extrabold text-[#12344d]">{name}</h3><p className="mt-1 text-sm font-semibold text-[#1680c9]">{role}</p><p className="mt-3 text-xs leading-5 text-slate-500">Demo profile — replace with verified clinician details and credentials.</p></div></article>)}</div>
    </div></section>
  )
}

export function Testimonial() {
  return <section className="bg-[#12344d] py-20 text-white"><div className="container-shell grid items-center gap-10 md:grid-cols-[.7fr_1.3fr]"><div><p className="text-xs font-extrabold tracking-[.16em] text-[#8ed7ca]">THE CARE EXPERIENCE</p><h2 className="mt-4 text-4xl font-extrabold leading-tight">A better experience starts with being heard.</h2></div><div className="rounded-3xl border border-white/10 bg-white/[.06] p-8 sm:p-10"><Quote className="text-[#8ed7ca]" size={32}/><p className="mt-5 text-xl leading-9 text-blue-50">“The team took time to understand my concerns and explain the next steps clearly. I felt comfortable asking questions.”</p><p className="mt-6 text-sm font-bold">Illustrative patient feedback</p><p className="mt-1 text-xs text-blue-200">Sample content for website demonstration — not a real patient review.</p></div></div></section>
}

export function Appointment() {
  function submit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const lines = [
      'Hello CarePlus Clinic, I would like to request an appointment.',
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `Service: ${data.get('service')}`,
      `Preferred date: ${data.get('date') || 'Flexible'}`,
      `Message: ${data.get('message') || 'Not provided'}`,
    ]
    const url = `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }
  return (
    <section id="appointment" className="section-pad"><div className="container-shell grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
      <div><p className="eyebrow">Take the first step</p><h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-[#12344d] sm:text-5xl">Let's plan your <span className="text-[#1680c9]">visit.</span></h2><p className="mt-5 max-w-md leading-8 text-slate-600">Share a few details and our team can follow up to help arrange a suitable appointment time.</p><div className="mt-9 space-y-5">
        {[[Phone, 'Call us', clinic.phone], [Clock3, 'Opening hours', clinic.hours], [MapPin, 'Find us', clinic.address]].map(([Icon, label, value]) => <div key={label} className="flex gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#eaf5fd] text-[#1677c8]"><Icon size={20}/></span><span><b className="block text-sm text-[#12344d]">{label}</b><span className="mt-1 block text-sm text-slate-500">{value}</span></span></div>)}
      </div></div>
      <form onSubmit={submit} className="soft-shadow rounded-[30px] border border-slate-100 bg-white p-6 sm:p-9">
        <h3 className="text-2xl font-extrabold text-[#12344d]">Appointment enquiry</h3><p className="mt-2 text-sm text-slate-500">Complete the form to continue to WhatsApp.</p>
        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-bold text-slate-700">Full name<input name="name" required autoComplete="name" placeholder="Your name" className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal outline-none transition focus:border-blue-400 focus:bg-white"/></label>
          <label className="text-sm font-bold text-slate-700">Phone number<input name="phone" type="tel" required pattern="[0-9+() -]{8,}" autoComplete="tel" placeholder="+91 98765 43210" className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal outline-none transition focus:border-blue-400 focus:bg-white"/></label>
          <label className="text-sm font-bold text-slate-700">Service<select name="service" required className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal outline-none focus:border-blue-400"><option value="">Choose a service</option>{services.map(s => <option key={s.title}>{s.title}</option>)}</select></label>
          <label className="text-sm font-bold text-slate-700">Preferred date<input name="date" type="date" min={new Date().toISOString().slice(0, 10)} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal outline-none focus:border-blue-400"/></label>
          <label className="text-sm font-bold text-slate-700 sm:col-span-2">How can we help?<textarea name="message" rows="3" placeholder="Optional message — do not include sensitive medical information." className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal outline-none focus:border-blue-400"/></label>
        </div>
        <button type="submit" className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#1677c8] px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-200 transition hover:bg-[#1166ad]">Send appointment request <ArrowUpRight size={17}/></button>
        <p className="mt-4 text-center text-[11px] leading-5 text-slate-400">This demo form opens WhatsApp. It does not store information or confirm an appointment.</p>
      </form>
    </div></section>
  )
}

export function Contact() {
  return <section id="contact" className="bg-[#eff7fc] py-16"><div className="container-shell grid gap-8 md:grid-cols-[1fr_auto] md:items-center"><div><p className="eyebrow">We're here to help</p><h2 className="mt-3 text-3xl font-extrabold text-[#12344d]">Have a question before your visit?</h2><p className="mt-3 text-slate-600">Get in touch with our team for general enquiries and appointment assistance.</p></div><a href={`https://wa.me/${clinic.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#12344d] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#1b4b6b]">Chat on WhatsApp <ArrowUpRight size={17}/></a></div></section>
}

export function Footer() {
  return <footer className="bg-[#0d293d] py-12 text-white"><div className="container-shell">
    <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
      <div><div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-[#8ed7ca]"><HeartPulse size={24}/></span><b className="text-xl">CarePlus Clinic</b></div><p className="mt-5 max-w-sm text-sm leading-7 text-blue-100/70">Compassionate, accessible healthcare for individuals and families. Your wellbeing comes first.</p></div>
      <div><h4 className="font-extrabold">Explore</h4><div className="mt-5 grid gap-3 text-sm text-blue-100/70">{[['About us','#about'],['Our services','#services'],['Our doctors','#doctors'],['Appointments','#appointment']].map(([t,h]) => <a key={t} href={h} className="transition hover:text-white">{t}</a>)}</div></div>
      <div><h4 className="font-extrabold">Contact</h4><div className="mt-5 space-y-3 text-sm text-blue-100/70"><p>{clinic.address}</p><a href={`tel:${clinic.phone}`} className="block hover:text-white">{clinic.phone}</a><a href={`mailto:${clinic.email}`} className="block hover:text-white">{clinic.email}</a><p>{clinic.hours}</p></div></div>
    </div>
    <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-blue-100/50 sm:flex-row"><p>© {new Date().getFullYear()} CarePlus Clinic. Demo website concept.</p><p>Website concept by Tezz Start</p></div>
    <p className="mt-4 text-[10px] leading-5 text-blue-100/40">Demonstration only. Clinic identity, doctors, services, contact details, timings and testimonials are fictional placeholders and must be verified before publication. This website is not a medical advice service.</p>
  </div></footer>
}
