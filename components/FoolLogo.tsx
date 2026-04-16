export default function FoolLogo({ className = "fool-logo" }: { className?: string }) {
  return (
    <img
      src="/fool-hat-logo.png"
      alt="Fool hat logo"
      className={className}
      draggable={false}
    />
  );
}
