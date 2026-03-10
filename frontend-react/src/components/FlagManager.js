import React, { useEffect, useState } from 'react';
import flagService from '../services/flag';

export default function FlagManager() {
  const [flags, setFlags] = useState([]);
  const [newFlag, setNewFlag] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadFlags = () => {
    setError('');
    flagService.getFlags()
      .then(res => setFlags(res.data))
      .catch(e => setError('Failed to load flags'));
  };

  useEffect(() => {
    loadFlags();
  }, []);

const toggle = (name) => {
  console.log("Toggling flag:", name);

  flagService.toggleFlag(name)
    .then(() => {
      setSuccess(`Flag ${name} toggled`);
      setTimeout(() => setSuccess(''), 3000);
      loadFlags();
    })
    .catch(e => {
      const msg = e.response?.data?.error || `Could not toggle ${name}`;
      setError(msg);
      loadFlags();
    });
};  

  const create = () => {
    if (!newFlag.trim()) {
      setError('Flag name required');
      return;
    }
    setLoading(true);
    flagService.createFlag(newFlag)
      .then(() => {
        setSuccess('Flag created');
        setNewFlag('');
        loadFlags();
      })
      .catch(e => setError('Create failed'))
      .finally(() => setLoading(false));
  };

  return (
    <div className="flag-manager">
      <div className="create">
        <input
          type="text"
          value={newFlag}
          onChange={e => setNewFlag(e.target.value)}
          placeholder="New flag name"
        />
        <button className="primary" onClick={create} disabled={loading}>Create</button>
      </div>
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}
      <ul className="flags">
        {flags.map(f => (
          <li key={f.id} className="flag-item">
            <span className="flag-name">{f.name}</span>
            <div className="actions">
              <label className="switch">
                <input
                  type="checkbox"
                  checked={f.enabled}
                  onChange={() => toggle(f.name)}
                />
                <span className="slider"></span>
              </label>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
