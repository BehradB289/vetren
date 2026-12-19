/// <reference types="vite/client" />

declare module 'virtual:project-media-index' {
  export const PROJECT_MEDIA_INDEX: Record<string, string[]>;
  export const PROJECT_CORRUPTED_MEDIA_INDEX: Record<
    string,
    Array<{ name: string; size: number }>
  >;
}
