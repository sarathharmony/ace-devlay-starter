import React from 'react';
import ReactDOM from 'react-dom/client';
import { DevLayCustomerShell } from '@acetoprod/devlay-oss';
// Bundled overlay stylesheet (auth-gate login card, HUD/command bar, panels).
// Without this import the overlay renders as unstyled plain text.
import '@acetoprod/devlay-oss/devlay-embed.css';
import App from './App';
import './index.css';

// The DevLay overlay talks to the ACE Engine over WebSockets on port 3002 of the
// same host. The prebuilt devlay-oss bundle can't read this app's build-time env,
// so resolve the URL at runtime from the current hostname (works locally and on
// the dev VM behind its external IP). VITE_DEVLAY_WS can override it.
const engineWsUrl =
  (import.meta.env.VITE_DEVLAY_WS as string | undefined) ||
  (typeof window !== 'undefined'
    ? `ws://${window.location.hostname}:3002`
    : 'ws://localhost:3002');

// Platform SPA origin for DevLay embed "Sign in with Google / GitHub". The
// prebuilt bundle can't read this app's env, so hand it over via a runtime
// global (same pattern as __ACE_ENGINE_URL__).
const platformWebUrl = import.meta.env.VITE_PLATFORM_WEB_URL as string | undefined;

if (typeof window !== 'undefined') {
  (window as unknown as { __ACE_ENGINE_URL__?: string }).__ACE_ENGINE_URL__ =
    engineWsUrl;
  if (platformWebUrl) {
    (
      window as unknown as { __ACE_PLATFORM_WEB_URL__?: string }
    ).__ACE_PLATFORM_WEB_URL__ = platformWebUrl;
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
    <DevLayCustomerShell engineWsUrl={engineWsUrl} enabled />
  </React.StrictMode>,
);
