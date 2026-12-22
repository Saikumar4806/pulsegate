import { useEffect, useState } from 'react';
import { api } from './api.js';
import { TRAFFIC } from './traffic.js';
import FlowCard from './components/FlowCard.jsx';

export default function App() {
  const [flows, setFlows] = useState([]);
  const [error, setError] = useState('');
  const run = async action => {
    try { setError(''); await action?.(); setFlows(await api()); } catch (e) { setError(e.message); }
  };
  useEffect(() => { run(); }, []);
  const override = (e, id) => {
    e.preventDefault();
    const { reason } = e.target;
    run(() => api(`/${id}/override`, 'PATCH', { limitPercent: 100, reason: reason.value }));
  };
  return (
    <main>
      <h1>PulseGate</h1>
      <p>Spots low-rate DoS pulses and limits them in proportion to how sure it is.</p>
      {Object.entries(TRAFFIC).map(([name, gen]) => (
        <button key={name} onClick={() => run(() => api('', 'POST', { source: `10.0.0.${1 + Math.floor(Math.random() * 254)}`, samples: gen() }))}>Send {name.toLowerCase()}</button>
      ))}
      {error && <p role="alert">{error}</p>}
      {!flows.length && <p>No flows yet. Send some traffic to begin.</p>}
      {flows.map(f => <FlowCard key={f._id} flow={f} onOverride={override} />)}
    </main>
  );
}
