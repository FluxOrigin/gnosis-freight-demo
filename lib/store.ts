// lib/store.ts
import { EventEmitter } from "events";
import { addHours } from "date-fns";
import { Container, ContainerStatus } from "./types";

export type StoreEvent = { type: "containers:update"; at: number };

const emitter = new EventEmitter();

// keep across hot-reloads in dev
const g = globalThis as unknown as {
  __STORE__?: { containers: Container[]; emitter: EventEmitter };
};

if (!g.__STORE__) {
  const seed: Container[] = Array.from({ length: 22 }).map((_, i) => ({
    id: `C${1000 + i}`,
    containerNo: `MSKU${Math.floor(1000000 + Math.random() * 8999999)}`,
    vessel: ["Maersk Idaho", "CMA CGM Titan", "OOCL Japan", "Ever Glory"][i % 4],
    port: ["LAX", "CHS", "NYC", "SAV", "HOU"][i % 5],
    eta: addHours(new Date(), (i % 7) * 12).toISOString(),
    status: (["IN_PORT", "AT_SEA", "CUSTOMS_HOLD", "DELAYED"] as const)[i % 4],
    delayHours: i % 4 === 3 ? 6 + (i % 5) * 3 : 0,
    lat: 24 + Math.random() * 30,
    lon: -95 + Math.random() * 30,
  }));
  g.__STORE__ = { containers: seed, emitter };
}

export const store = g.__STORE__!;

function updateEvent(): StoreEvent {
  return { type: "containers:update", at: Date.now() };
}

export function broadcast(): void {
  store.emitter.emit("update", updateEvent());
}

export function randomUpdate(): void {
  const idx = Math.floor(Math.random() * store.containers.length);
  const c = store.containers[idx];
  if (!c) return;

  const nextStatusMap: Record<ContainerStatus, ContainerStatus> = {
    IN_PORT: "AT_SEA",
    AT_SEA: "IN_PORT",
    CUSTOMS_HOLD: "IN_PORT",
    DELAYED: "IN_PORT",
    DELIVERED: "DELIVERED",
  };

  if (c.status !== "DELIVERED") {
    c.status = Math.random() < 0.4 ? "DELAYED" : nextStatusMap[c.status];
    c.delayHours = c.status === "DELAYED" ? Math.floor(2 + Math.random() * 18) : 0;
  } else {
    c.delayHours = 0;
  }
  broadcast();
}

export function markDelivered(id: string): void {
  const c = store.containers.find((x) => x.id === id);
  if (c) {
    c.status = "DELIVERED";
    c.delayHours = 0;
    broadcast();
  }
}
