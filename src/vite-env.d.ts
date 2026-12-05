/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VUE_APP_IMGUR_ID?: string;
  readonly VUE_APP_MAPBOX_TOKEN?: string;
  readonly VUE_APP_PARSE_APP_ID?: string;
  readonly VUE_APP_PARSE_JS_KEY?: string;
  readonly VUE_APP_PARSE_SERVER_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
