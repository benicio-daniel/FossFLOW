import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import 'fossflow/dist/styles.css';
import 'react-quill/dist/quill.snow.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import * as serviceWorkerRegistration from './serviceWorkerRegistration';
import { ErrorBoundary } from 'react-error-boundary';
import ErrorBoundaryFallbackUI from './components/ErrorBoundary';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <ErrorBoundary FallbackComponent={ErrorBoundaryFallbackUI}>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

// Darktools adaptation: the service worker is intentionally DISABLED here.
// FossFLOW is vendored into the QA Suite and served under the /fossflow/
// subpath, where an offline cache-first worker (a) can't find its root-scoped
// /service-worker.js and (b) serves stale bundles after every rebuild, which
// fights the "easily iterate" workflow. unregister() also clears any worker a
// previous visit installed. Re-enable register() below if you want PWA/offline.
serviceWorkerRegistration.unregister();
