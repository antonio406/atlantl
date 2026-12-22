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
