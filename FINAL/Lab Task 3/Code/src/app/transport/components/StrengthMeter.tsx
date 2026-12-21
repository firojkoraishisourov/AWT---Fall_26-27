import { getPasswordStrength } from "../validate";

// Full class names only, chosen from an object (no ${ } in className)
const meterStyles = {
  weak: {
    bar: "h-2 w-1/3 rounded-full bg-red-500",
    text: "mt-1 text-xs font-semibold text-red-600",
    label: "Weak",
  },
  medium: {
    bar: "h-2 w-2/3 rounded-full bg-yellow-400",
    text: "mt-1 text-xs font-semibold text-yellow-600",
    label: "Medium",
  },
  strong: {
    bar: "h-2 w-full rounded-full bg-green-500",
    text: "mt-1 text-xs font-semibold text-green-600",
    label: "Strong",
  },
};

export default function StrengthMeter({ password }: { password: string }) {
  const strength = getPasswordStrength(password);

  return (
    <div className="mt-2">
      {/* grey track */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
        {strength !== "none" && <div className={meterStyles[strength].bar} />}
      </div>
      {strength !== "none" && (
        <p className={meterStyles[strength].text}>{meterStyles[strength].label}</p>
      )}
    </div>
  );
}