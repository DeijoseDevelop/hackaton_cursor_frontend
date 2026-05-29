export default function MarqueeRow({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full overflow-hidden py-4">
      <div className="flex animate-marquee" style={{ width: 'max-content' }}>
        {children}
        {children}
      </div>
    </div>
  );
}
