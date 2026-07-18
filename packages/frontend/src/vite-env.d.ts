/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PORT?: string;
  readonly VITE_DEVLAY_WS?: string;
  readonly VITE_PLATFORM_WEB_URL?: string;
  readonly VITE_GATEWAY_INTERNAL_URL?: string;
  readonly VITE_HMR_PORT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
