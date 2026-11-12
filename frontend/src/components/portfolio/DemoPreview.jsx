// Optional device-preview wrapper for portfolio items.
export default function DemoPreview({ children, label }) {
  return (
    <div className="mx-auto w-full max-w-[320px] rounded-[2rem] border-[10px] border-charcoal bg-black shadow-2xl">
      <div className="overflow-hidden rounded-[1.4rem] bg-ivory">
        {children}
      </div>
      {label && (
        <p className="py-2 text-center text-[10px] uppercase tracking-[0.25em] text-charcoal/50">
          {label}
        </p>
      )}
    </div>
  );
}
