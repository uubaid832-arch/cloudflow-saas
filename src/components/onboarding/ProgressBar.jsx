function ProgressBar({ step }) {
  const percentage = (step / 4) * 100;

  return (
    <div className="mb-10">
      <div className="flex justify-between mb-2">
        <span>Step {step} of 4</span>
        <span>{percentage}%</span>
      </div>

      <div className="w-full bg-slate-700 h-3 rounded-full">
        <div
          className="bg-cyan-500 h-3 rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;
