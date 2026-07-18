# DevLay Starter

A React + Vite starter with **DevLay** built in — the on-page agent overlay
(`DevLayCustomerShell`) and the standalone **DevLay Master** console the ACE
Engine serves at `/__master/`.

Clone it, sign in through the DevLay login pinned at the bottom of the page, and
prompt the agent to build features. Changes hot-reload instantly.

## Layout

```
ace.json                     # ACE v3 manifest (single frontend service, dev env)
ace-setup.sh                 # idempotent host provisioning (pnpm install)
packages/frontend/           # Vite + React SPA
  src/main.tsx               # mounts <App /> + <DevLayCustomerShell />
  src/App.tsx                # the landing page — edit this (or ask the agent)
```

## Local development

```bash
pnpm install
pnpm dev            # http://localhost:5173
```

The DevLay overlay connects to the ACE Engine over WebSockets on port `3002` of
the current host. Override with `VITE_DEVLAY_WS` if needed.

## Publishing

This is a **development-only Starter**: build here, then publish it as a free
public template that other builders clone with `ace createapp`. Build a paid
PaaS on top of a Starter when you're ready to monetize.
