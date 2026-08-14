export default function GridBackdrop({ className = "" }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div
        className="absolute inset-0 opacity-[0.05] animate-drift"
        style={{
          backgroundImage:
            "linear-gradient(#3E7BFA 1px, transparent 1px), linear-gradient(90deg, #3E7BFA 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="absolute inset-0 bg-grid-fade" />
    </div>
  );
}
