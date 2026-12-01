import { faNumber } from "@/data/catalog";

export function Money({ amount, className = "" }: { amount: number; className?: string }) {
  return (
    <span className={`price ${className}`.trim()}>
      {faNumber.format(amount)} <small>تومان</small>
    </span>
  );
}
