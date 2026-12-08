import { LoginCard } from "@/components/LoginCard";

export default function VulnerablePage() {
  return (
    <LoginCard
      modeTitle="SQLi Demo — Vulnerable"
      modeBadge="No Defense"
      endpoint="/api/vulnerable/login"
      hint="Local simulation: try username admin' -- with any password. No SQL is executed."
    />
  );
}