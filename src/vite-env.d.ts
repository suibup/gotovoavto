/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL вашего backend для приёма заявок (необязательно) */
  readonly VITE_FORM_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
