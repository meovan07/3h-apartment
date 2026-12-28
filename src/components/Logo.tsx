export default function Logo() {
  return (
    <div className="flex items-center gap-2.5 select-none">
      {/* Square mark */}
      <div className="logo-mark grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gold text-cream">
        <span
          className="font-serif font-semibold leading-none"
          style={{ fontSize: '13px', letterSpacing: '-0.02em' }}
        >
          3H
        </span>
      </div>

      {/* Wordmark */}
      <div className="flex flex-col leading-none gap-[3px]">
        <span className="font-sans text-on-bar font-semibold uppercase" style={{ fontSize: '10px', letterSpacing: '3px' }}>
          Apartment
        </span>
        <span className="font-sans text-bar-accent" style={{ fontSize: '7.5px', letterSpacing: '2px' }}>
          ĐÀ NẴNG · VIETNAM
        </span>
      </div>
    </div>
  )
}
