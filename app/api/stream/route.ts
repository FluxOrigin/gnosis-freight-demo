// app/api/stream/route.ts
import { store } from "../../../lib/store";

export const runtime = "nodejs";

export async function GET() {
  const stream = new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder();
      const send = (data: unknown) => {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
      };

      send({ type: "connected", at: Date.now() });

      const onUpdate = (payload: unknown) => send(payload);
      store.emitter.on("update", onUpdate);

      const keepAlive = setInterval(() => send({ type: "ping", at: Date.now() }), 25_000);

      return () => {
        clearInterval(keepAlive);
        store.emitter.off("update", onUpdate);
      };
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}