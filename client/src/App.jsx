// client/src/App.js
import React, { useEffect, useState } from 'react';

function App() {
  const [msg, setMsg] = useState('loading...');

  useEffect(() => {
    fetch('/api/hello')
      .then((r) => r.json())
      .then((d) => setMsg(d.message))
      .catch(() => setMsg('Could not reach API'));
  }, []);

  return (
    <div style={{ padding: 32, fontFamily: 'system-ui, sans-serif' }}>
      <h1>React Frontend</h1>
      <p>API says: <strong>{msg}</strong></p>
    </div>
  );
}

export default App;
