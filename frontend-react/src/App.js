import React, { useEffect, useState } from 'react';
import FlagManager from './components/FlagManager';
import flagService from './services/flag';

function ExampleFeature({ flagName }) {
  const [enabled, setEnabled] = useState(false);

  const load = () => {
    flagService.getFlag(flagName)
      .then(res => setEnabled(res.data.enabled))
      .catch(() => setEnabled(false));
  };

  useEffect(() => {
    load();
    const iv = setInterval(load, 5000);
    return () => clearInterval(iv);
  }, [flagName]);

  if (!enabled) return null;
  return <button className="example-button">Secret Action</button>;
}

function App() {
  return (
    <div className="App">
      <h1>Feature Flag Manager</h1>
      <FlagManager />
      <h2>Usage Example</h2>
      <p>The button below appears only when the <code>new_dashboard</code> flag is on:</p>
      <ExampleFeature flagName="new_dashboard" />
    </div>
  );
}

export default App;
