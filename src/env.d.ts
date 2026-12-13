/// <reference path="../.astro/types.d.ts" />

interface FriendStoreApi {
  schemaVersion: number;
  localRootKey: string;
  sessionRootKey: string;
  getLocal(key: string): unknown;
  setLocal(key: string, value: unknown): void;
  removeLocal(key: string): void;
  getSession(key: string): unknown;
  setSession(key: string, value: unknown): void;
  removeSession(key: string): void;
}

interface Window {
  __FRIEND_STORE__?: FriendStoreApi;
}
