type SeatsBarProps = {
  booked: number;
  seats: number;
};

export default function SeatsBar({ booked, seats }: SeatsBarProps) {
  const percent = Math.round((booked / seats) * 100);
  const isFull = booked >= seats;

  return (
    <div>
      {/* grey track */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
        {/* coloured fill: red when full. Inline style ONLY for the width */}
        <div
          className={isFull ? "h-2 rounded-full bg-red-500" : "h-2 rounded-full bg-blue-500"}
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-1 text-xs text-gray-500">
        {booked} / {seats} booked
      </p>
    </div>
  );
}