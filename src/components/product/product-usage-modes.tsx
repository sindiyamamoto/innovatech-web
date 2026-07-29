import { Activity } from "react";

interface ProductUsageModesProps {
  usageModes?: {
    label: string;
    description: string;
  }[];
}

export function ProductUsageModes({
  usageModes,
}: ProductUsageModesProps) {
  return (
    <Activity mode={usageModes?.length ? "visible" : "hidden"}>
      <ol className="list-disc pl-6 space-y-2">
        {usageModes?.map((mode) => (
          <li key={mode.label}>
            <strong>{mode.label}:</strong> {mode.description}
          </li>
        ))}
      </ol>
    </Activity>
  );
}