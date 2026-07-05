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
      className="fixed bottom-[56px] left-0 right-0 z-40"
      style={{
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        background: 'rgba(13, 17, 23, 0.92)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderTop: '1px solid rgba(255, 255, 255, 0.06)',
      }}
    >
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex gap-5">
          <div>
            <p className="font-display text-[9px] font-bold uppercase tracking-[0.12em]" style={{ color: '#555568' }}>
              Sets
            </p>
            <p className="font-mono text-sm font-bold" style={{ color: '#F0F0F5' }}>
              {completedSets}<span style={{ color: '#555568' }}>/{totalSets}</span>
            </p>
          </div>
          <div>
            <p className="font-display text-[9px] font-bold uppercase tracking-[0.12em]" style={{ color: '#555568' }}>
              Volume
            </p>
            <p className="font-mono text-sm font-bold" style={{ color: '#F0F0F5' }}>{volumeStr} lbs</p>
          </div>
        </div>
        {!isFinished ? (
          <button
            onClick={onFinish}
            disabled={completedSets === 0}
            className="font-display rounded-lg px-5 py-2.5 text-sm font-bold uppercase tracking-wider transition-opacity disabled:opacity-30"
            style={{
              background: '#E8A838',
              color: '#06080C',
              boxShadow: '0 0 20px rgba(232, 168, 56, 0.2)',
            }}
          >
            FINISH
          </button>
        ) : (
          <span
            className="font-display rounded-lg px-4 py-2 text-sm font-bold uppercase tracking-wider"
            style={{
              background: 'rgba(52, 199, 89, 0.12)',
              color: '#34C759',
              border: '1px solid rgba(52, 199, 89, 0.2)',
            }}
          >
            Completed
          </span>
        )}
      </div>
    </div>
  );
}
