import { CircleCheckBig } from "lucide-react";

interface ProductBenefitsListProps {
  benefits: string[];
}

export function ProductBenefitsList({ benefits }: ProductBenefitsListProps) {
  return (
    <ul className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
      {benefits.map((benefit) => (
        <li key={benefit} className="flex items-center gap-2">
          <CircleCheckBig className="text-primary" strokeWidth={2.5} />
          <span className="text-base lg:text-xl">{benefit}</span>
        </li>
      ))}
    </ul>
  );
}