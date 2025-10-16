"use client";

import axios from "axios";
import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";

export default function RealtimeControls() {
  const qc = useQueryClient();

  useEffect(() => {
    const es = new EventSource("/api/stream");
    es.onmessage = () => {
      qc.invalidateQueries({ queryKey: ["containers"] });
    };
    return () => es.close();
  }, [qc]);

  async function simulate() {
    await axios.post("/api/containers");
    qc.invalidateQueries({ queryKey: ["containers"] });
  }

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={simulate}
        className="px-3 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 border border-neutral-700"
      >
        Simulate Random Update
      </button>
      <span className="text-xs text-neutral-400">
        Live updates enabled (SSE). Press to generate a change.
      </span>
    </div>
  );
}
