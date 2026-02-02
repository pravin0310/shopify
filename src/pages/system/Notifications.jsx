import { useState } from 'react';
import './Notifications.css';

const mockLogs = [
  { id: 1, time: '2025-02-02 10:30:00', type: 'info', message: 'Order ORD-003 status updated to Processing' },
  { id: 2, time: '2025-02-02 10:25:00', type: 'warning', message: 'Low stock alert: Product B (3 units)' },
  { id: 3, time: '2025-02-02 09:15:00', type: 'info', message: 'New order ORD-003 received' },
  { id: 4, time: '2025-02-01 16:00:00', type: 'success', message: 'Inventory sync completed' },
  { id: 5, time: '2025-02-01 15:45:00', type: 'error', message: 'Payment gateway timeout (retried successfully)' },
];

export default function Notifications() {
  const [logs] = useState(mockLogs);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? logs : logs.filter((l) => l.type === filter);

  const getTypeClass = (type) => {
    switch (type) {
      case 'success': return 'log-success';
      case 'warning': return 'log-warning';
      case 'error': return 'log-error';
      default: return 'log-info';
    }
  };

  return (
    <div className="page">
      <h1 className="page-title">Notifications / Logs</h1>
      <div className="notifications-toolbar">
        <span>Filter:</span>
        <button
          type="button"
          className={filter === 'all' ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm'}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button
          type="button"
          className={filter === 'info' ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm'}
          onClick={() => setFilter('info')}
        >
          Info
        </button>
        <button
          type="button"
          className={filter === 'warning' ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm'}
          onClick={() => setFilter('warning')}
        >
          Warning
        </button>
        <button
          type="button"
          className={filter === 'error' ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm'}
          onClick={() => setFilter('error')}
        >
          Error
        </button>
      </div>
      <div className="notifications-list card">
        {filtered.map((log) => (
          <div key={log.id} className={`notification-item ${getTypeClass(log.type)}`}>
            <span className="log-time">{log.time}</span>
            <span className="log-type">{log.type}</span>
            <span className="log-message">{log.message}</span>
          </div>
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="empty-state card">
          <p>No notifications match the filter.</p>
        </div>
      )}
    </div>
  );
}
