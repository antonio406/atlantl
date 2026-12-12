import { m } from 'motion/react'

const EASE = [0.22, 1, 0.36, 1]

export function BrowserFrame({ url, children, className = '' }) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-white text-[#1d1d1f] shadow-2xl shadow-black/30 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-black/5 bg-[#f1f1f4] px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="mx-auto truncate rounded-md bg-white px-4 py-0.5 text-[11px] text-black/45">{url}</span>
      </div>
      {children}
    </div>
  )
}

export function PhoneFrame({ children, className = '' }) {
  return (
    <div className={`rounded-[2.4rem] bg-[#111] p-2 shadow-2xl shadow-black/40 ${className}`}>
      <div className="relative h-full overflow-hidden rounded-[2rem] bg-white text-[#1d1d1f]">
        <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-[#111]" />
        {children}
      </div>
    </div>
  )
}

const rise = (i = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: EASE, delay: 0.15 + i * 0.07 },
})

/* ---------- Tostadores Altamira · e-commerce ---------- */
export function ShopMockup({ palette }) {
  const products = [
    { name: 'Chiapas Lavado', price: '$289', tone: '#8a5a3b' },
    { name: 'Veracruz Natural', price: '$315', tone: '#b0763f' },
    { name: 'Oaxaca Honey', price: '$340', tone: '#5e3b27' },
  ]
  return (
    <BrowserFrame url="tostadoresaltamira.mx" className="w-full max-w-xl">
      <div className="bg-[#f8f1e7] p-4 md:p-5">
        <div className="flex items-center justify-between text-[11px] font-semibold">
          <span className="font-display text-sm tracking-widest" style={{ color: palette.bg }}>ALTAMIRA</span>
          <span className="hidden gap-4 text-black/50 sm:flex"><span>Cafés</span><span>Métodos</span><span>Suscripción</span></span>
          <m.span
            className="rounded-full px-3 py-1 text-white"
            style={{ backgroundColor: palette.accent }}
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 2.4 }}
          >
            Carrito (2)
          </m.span>
        </div>
        <div className="mt-4 rounded-xl p-4 text-[#f3e6d6]" style={{ backgroundColor: palette.bg }}>
          <p className="font-display text-base font-extrabold leading-tight md:text-lg">Café de especialidad,<br />directo a tu puerta.</p>
          <span className="mt-3 inline-block rounded-full px-3 py-1 text-[11px] font-bold text-[#3b2a20]" style={{ backgroundColor: palette.accent }}>
            Suscríbete · 15% off
          </span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {products.map((p, i) => (
            <m.div key={p.name} {...rise(i)} className="rounded-xl bg-white p-2.5">
              <div className="flex h-16 items-end justify-center rounded-lg bg-[#efe4d4] md:h-20">
                <div className="h-12 w-9 rounded-t-md rounded-b-sm md:h-14 md:w-10" style={{ backgroundColor: p.tone }} />
              </div>
              <p className="mt-2 truncate text-[10px] font-semibold md:text-[11px]">{p.name}</p>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-[11px] font-bold">{p.price}</span>
                <span className="grid size-5 place-items-center rounded-md text-xs text-white" style={{ backgroundColor: palette.bg }}>+</span>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  )
}

/* ---------- Nova Dental · booking site ---------- */
export function BookingMockup({ palette }) {
  const days = ['L 12', 'M 13', 'M 14', 'J 15', 'V 16']
  const slots = ['9:00', '10:30', '12:00', '16:00', '17:30', '19:00']
  return (
    <div className="relative">
      <PhoneFrame className="h-[420px] w-[210px] md:h-[470px] md:w-[235px]">
        <div className="flex h-full flex-col px-4 pb-4 pt-10" style={{ backgroundColor: '#f6fafb' }}>
          <p className="text-[11px] text-black/50">Hola, Ana</p>
          <p className="font-display text-lg font-extrabold leading-tight" style={{ color: palette.fg }}>Agenda tu cita</p>
          <div className="mt-4 rounded-xl bg-white p-3 shadow-sm">
            <p className="text-[10px] font-semibold text-black/45">Limpieza dental · 45 min</p>
            <div className="mt-2 flex justify-between gap-1">
              {days.map((d, i) => (
                <span
                  key={d}
                  className="flex-1 rounded-lg py-1.5 text-center text-[10px] font-semibold"
                  style={i === 2 ? { backgroundColor: palette.accent, color: '#fff' } : { backgroundColor: palette.bg }}
                >
                  {d.split(' ')[0]}<br />{d.split(' ')[1]}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {slots.map((s, i) => (
              <m.span
                key={s}
                {...rise(i)}
                className="rounded-lg border py-1.5 text-center text-[11px] font-semibold"
                style={i === 1 ? { backgroundColor: palette.fg, color: '#fff', borderColor: palette.fg } : { borderColor: '#dbe7eb' }}
              >
                {s}
              </m.span>
            ))}
          </div>
          <span className="mt-auto rounded-xl py-2.5 text-center text-xs font-bold text-white" style={{ backgroundColor: palette.accent }}>
            Confirmar cita
          </span>
        </div>
      </PhoneFrame>
      <m.div
        initial={{ opacity: 0, x: 30, scale: 0.9 }}
        whileInView={{ opacity: 1, x: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 200, damping: 16, delay: 0.7 }}
        className="absolute -right-16 top-24 flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-[11px] font-semibold text-[#14323d] shadow-xl md:-right-24"
      >
        <span className="grid size-5 place-items-center rounded-full text-white" style={{ backgroundColor: palette.accent }}>✓</span>
        Cita confirmada · Mié 10:30
      </m.div>
    </div>
  )
}

/* ---------- Ferretería El Puente · ZOHO CRM ---------- */
export function CrmMockup({ palette }) {
  const bars = [45, 62, 38, 80, 70, 92, 58]
  const kpis = [
    { label: 'Cotizaciones', value: '128' },
    { label: 'Tasa de cierre', value: '64%' },
    { label: 'Sucursales', value: '3' },
  ]
  return (
    <BrowserFrame url="crm · ferreteria-elpuente" className="w-full max-w-xl">
      <div className="flex bg-[#f5f6f8]">
        <div className="flex w-10 flex-col items-center gap-3 py-4" style={{ backgroundColor: palette.bg }}>
          <span className="size-4 rounded-md" style={{ backgroundColor: palette.accent }} />
          {[0, 1, 2, 3].map((i) => <span key={i} className="size-4 rounded-md bg-white/15" />)}
        </div>
        <div className="flex-1 p-4">
          <p className="text-[11px] font-semibold text-black/45">Panel de ventas · Diciembre</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {kpis.map((k, i) => (
              <m.div key={k.label} {...rise(i)} className="rounded-lg bg-white p-2.5">
                <p className="text-[9px] text-black/45 md:text-[10px]">{k.label}</p>
                <p className="font-display text-base font-extrabold md:text-lg" style={{ color: palette.bg }}>{k.value}</p>
              </m.div>
            ))}
          </div>
          <div className="mt-3 flex h-24 items-end gap-2 rounded-lg bg-white p-3">
            {bars.map((h, i) => (
              <m.span
                key={i}
                className="flex-1 rounded-t-md"
                style={{ backgroundColor: i === 5 ? palette.accent : '#d9dbe1' }}
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.3 + i * 0.06 }}
              />
            ))}
          </div>
          <div className="mt-3 space-y-1.5">
            {['Constructora Valle · $48,200', 'Taller Ruiz · $12,950', 'Obras del Norte · $31,700'].map((row) => (
              <div key={row} className="flex items-center justify-between rounded-md bg-white px-2.5 py-1.5 text-[10px]">
                <span>{row}</span>
                <span className="rounded-full px-2 py-0.5 font-semibold" style={{ backgroundColor: '#fff1db', color: '#b86e00' }}>Enviada</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </BrowserFrame>
  )
}

/* ---------- Mezcal Sombra Azul · branding + social ---------- */
export function SocialMockup({ palette }) {
  const tiles = [
    palette.accent, palette.bg, '#2a3570',
    '#0c1028', palette.accent, '#3c4aa8',
    '#1d2650', '#8d98ff', palette.bg,
  ]
  return (
    <PhoneFrame className="h-[420px] w-[210px] md:h-[470px] md:w-[235px]">
      <div className="h-full bg-white px-3 pt-10">
        <div className="flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-full p-0.5" style={{ background: `linear-gradient(135deg, ${palette.accent}, #fe9900)` }}>
            <span className="grid size-full place-items-center rounded-full font-display text-xs font-extrabold text-white" style={{ backgroundColor: palette.bg }}>SA</span>
          </span>
          <div className="flex flex-1 justify-around text-center text-[10px]">
            <span><b className="block text-xs">142</b>posts</span>
            <span><b className="block text-xs">18.2k</b>seguidores</span>
          </div>
        </div>
        <p className="mt-2 text-[11px] font-bold">Mezcal Sombra Azul</p>
        <p className="text-[10px] text-black/50">Destilado a la sombra de la sierra.</p>
        <span className="mt-2 block rounded-md py-1 text-center text-[10px] font-bold text-white" style={{ backgroundColor: palette.accent }}>Seguir</span>
        <div className="mt-3 grid grid-cols-3 gap-0.5">
          {tiles.map((c, i) => (
            <m.div
              key={i}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.2 + i * 0.05 }}
              className="relative aspect-square overflow-hidden"
              style={{ backgroundColor: c }}
            >
              {i % 3 === 1 && <span className="absolute left-1/2 top-1/2 size-1/2 -translate-1/2 rounded-full bg-white/25" />}
              {i % 4 === 0 && <span className="absolute bottom-1.5 left-1.5 h-1/3 w-1/5 rounded-t-full bg-white/35" />}
            </m.div>
          ))}
        </div>
      </div>
    </PhoneFrame>
  )
}

/* ---------- Horizonte Norte · email marketing ---------- */
export function EmailMockup({ palette }) {
  return (
    <div className="relative w-full max-w-xl">
      <BrowserFrame url="correo · bandeja de entrada">
        <div className="bg-[#fafafa] p-4">
          <div className="flex items-center gap-2 text-[11px]">
            <span className="grid size-7 place-items-center rounded-full font-bold text-white" style={{ backgroundColor: palette.accent }}>H</span>
            <div>
              <p className="font-semibold">Horizonte Norte</p>
              <p className="text-black/45">Tu nuevo hogar te espera, Laura</p>
            </div>
          </div>
          <div className="mx-auto mt-3 max-w-sm overflow-hidden rounded-xl bg-white shadow-sm">
            <div className="relative h-24 overflow-hidden md:h-28" style={{ backgroundColor: palette.bg }}>
              <m.span
                className="absolute left-1/2 size-24 -translate-x-1/2 rounded-full"
                style={{ backgroundColor: palette.accent }}
                initial={{ top: '100%' }}
                whileInView={{ top: '35%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}
              />
              <span className="absolute inset-x-0 bottom-0 h-1/3" style={{ backgroundColor: palette.fg }} />
            </div>
            <div className="p-4">
              <p className="font-display text-sm font-extrabold">3 casas nuevas en tu zona</p>
              <div className="mt-2 space-y-1.5">
                <span className="block h-1.5 w-full rounded-full bg-black/10" />
                <span className="block h-1.5 w-4/5 rounded-full bg-black/10" />
              </div>
              <span className="mt-3 inline-block rounded-full px-4 py-1.5 text-[11px] font-bold text-white" style={{ backgroundColor: palette.accent }}>
                Agendar visita
              </span>
            </div>
          </div>
        </div>
      </BrowserFrame>
      <m.div
        initial={{ opacity: 0, y: 20, rotate: -6 }}
        whileInView={{ opacity: 1, y: 0, rotate: -3 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 180, damping: 14, delay: 0.8 }}
        className="absolute -bottom-6 -left-4 rounded-2xl px-4 py-3 shadow-xl md:-left-10"
        style={{ backgroundColor: palette.fg, color: palette.bg }}
      >
        <p className="font-display text-2xl font-extrabold">34%</p>
        <p className="text-[10px] font-semibold uppercase tracking-widest">tasa de apertura</p>
      </m.div>
    </div>
  )
}
