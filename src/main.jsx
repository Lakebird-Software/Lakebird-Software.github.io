import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

window.addEventListener('error', (e) => {
  document.body.innerHTML = `<pre style="color:#38bdf8;background:#030711;padding:20px;white-space:pre-wrap;font-size:13px;">Runtime Error:\n${e.message}\n${e.filename}:${e.lineno}</pre>`;
});

try {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App/>
    </React.StrictMode>
  );
} catch (err) {
  document.body.innerHTML = `<pre style="color:#f59e0b;background:#030711;padding:20px;white-space:pre-wrap;font-size:13px;">Mount Error:\n${err?.stack || err}</pre>`;
}
