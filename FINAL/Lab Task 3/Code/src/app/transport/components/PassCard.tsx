import { FEE_PER_MONTH } from "../validate";

export type Application = {
  fullName: string;
  studentId: string;
  route: string;
  slot: string;
  months: number;
};

type PassCardProps = {
  application: Application;
  onReset: () => void;
};

export default function PassCard({ application, onReset }: PassCardProps) {
  const totalFee = FEE_PER_MONTH * application.months;

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-green-300 bg-green-50 p-6 shadow-lg">
      <h2 className="text-2xl font-bold text-green-800">Application Successful</h2>
      <p className="mt-1 text-green-700">Your monthly bus pass has been confirmed.</p>

      <dl className="mt-5 space-y-2 text-gray-800">
        <div className="flex justify-between">
          <dt className="font-medium">Name</dt>
          <dd>{application.fullName}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="font-medium">Student ID</dt>
          <dd>{application.studentId}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="font-medium">Route</dt>
          <dd>{application.route}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="font-medium">Pickup slot</dt>
          <dd>{application.slot}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="font-medium">Months</dt>
          <dd>{application.months}</dd>
        </div>
      </dl>

      <div className="mt-5 rounded-lg bg-white p-4 text-center">
        <p className="text-sm text-gray-600">
          Total fee ({FEE_PER_MONTH} Tk x {application.months} months)
        </p>
        <p className="text-3xl font-bold text-blue-700">{totalFee} Tk</p>
      </div>

      <button
        onClick={onReset}
        className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
      >
        Apply again
      </button>
    </div>
  );
}