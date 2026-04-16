export default function JesterLogo({ className = "jester-logo" }: { className?: string }) {
  return <img src="/jester-logo.png" alt="Jester logo" className={className} draggable={false} />;
}
