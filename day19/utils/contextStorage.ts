import { AsyncLocalStorage } from "node:async_hooks";

interface Store {
  requestId: string;
}

let store: AsyncLocalStorage<Store>;

export function contextStorage() {
  if (!store) {
    store = new AsyncLocalStorage();
  }

  return store;
}
