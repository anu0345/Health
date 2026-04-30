import { useCounter } from "../../hooks/useCounter";

export default function AnimatedCounter({ 
  target, 
  suffix = "", 
  label = "", 
  started = false,
  duration = 3000 
}) {
  const value = useCounter(target, started, duration);

  return (
    <>
      <span className="stat-num">{started ? value.toLocaleString() : "0"}</span>
      <span>{suffix}</span>
      <span className="stat-label">{label}</span>
    </>
  );
}