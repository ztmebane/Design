export default function SessionSummary({ exercises, loggedExercises, onFinish, isFinished }) {
  let totalSets = 0;
  let completedSets = 0;
  let totalVolume = 0;

  loggedExercises.forEach((ex) => {
    ex.sets.forEach((set) => {
      totalSets++;
      if (set.completed) {
        completedSets++;
        if (set.weight && set.reps) {
          totalVolume += set.weight * set.reps;
        }
      }
    });
  });

  const volumeStr =
    totalVolume >= 1000
      ? `${(totalVolume / 1000).toFixed(1)}k`
      : `${totalVolume}`;

  return (
    <div
      className="fixed bottom-[62px] left-0 right-0 z-40 border-t border-border bg-bg-card/95 backdrop-blur-sm"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-text-ghost">Sets</p>
            <p className="text-sm font-bold text-text-primary">
              {completedSets}<span className="text-text-secondary">/{totalSets}</span>
            </p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-text-ghost">Volume</p>
            <p className="text-sm font-bold text-text-primary">{volumeStr} lbs</p>
          </div>
        </div>
        {!isFinished ? (
          <button
            onClick={onFinish}
            disabled={completedSets === 0}
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-bg-primary transition-opacity disabled:opacity-40"
          >
            Finish Workout
          </button>
        ) : (
          <span className="rounded-lg bg-success/20 px-4 py-2 text-sm font-bold text-success">
            Completed
          </span>
        )}
      </div>
    </div>
  );
}
