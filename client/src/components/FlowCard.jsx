import Trace from './Trace.jsx';

export default function FlowCard({ flow: f, onOverride }) {
  return (
        <article className={f.limitPercent < 100 ? 'limited' : ''}>
          <h2>{f.source}: {f.limitPercent}% of bandwidth allowed</h2>
          <Trace samples={f.samples} />
          <p>Band {f.band} of 5, score {f.score}. {f.bursts} {f.bursts === 1 ? 'burst' : 'bursts'}, high {Math.round(f.duty * 100)}% of the time, spacing regularity {f.regularity}.</p>
          {f.overrides.map(o => <p key={o._id}>Changed from {o.from}% to {o.to}%: {o.reason}</p>)}
          {f.limitPercent < 100 && (
            <form onSubmit={e => onOverride(e, f._id)}>
              <input name="reason" required maxLength="200" placeholder="Why is this a false alarm?" aria-label="Reason" />
              <button>Lift limit</button>
            </form>
          )}
        </article>
  );
}
