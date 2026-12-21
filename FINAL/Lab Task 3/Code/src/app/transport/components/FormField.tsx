type FormFieldProps = {
  label?: string;
  htmlFor?: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
};

// Full class names only. Normal / error / valid-touched input styles.
export function getInputClass(error?: string, valid?: boolean) {
  if (error) {
    return "w-full rounded-lg border border-red-500 bg-white px-4 py-2 outline-none focus:ring-2 focus:ring-red-500";
  }
  if (valid) {
    return "w-full rounded-lg border border-green-500 bg-white px-4 py-2 outline-none focus:ring-2 focus:ring-green-500";
  }
  return "w-full rounded-lg border border-gray-300 bg-white px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500";
}

// label + the input (children) + error text
export default function FormField({
  label,
  htmlFor,
  error,
  className,
  children,
}: FormFieldProps) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={htmlFor} className="mb-1 block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      {children}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}