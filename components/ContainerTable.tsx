"use client";

import { Container } from "@/lib/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { format } from "date-fns";
import clsx from "clsx";

export default function ContainerTable({ containers }: { containers: Container[] }) {
  const qc = useQueryClient();

  const deliver = useMutation({
    mutationFn: async (id: string) =>
      axios.patch("/api/containers", { id, action: "deliver" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["containers"] }),
  });

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-neutral-800/60">
          <tr className="text-left">
            <th className="px-4 py-3">ID</th>
            <th className="px-4 py-3">Container</th>
            <th className="px-4 py-3">Vessel</th>
            <th className="px-4 py-3">Port</th>
            <th className="px-4 py-3">ETA</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Delay (hrs)</th>
            <th className="px-4 py-3"></th>
          </tr>
        </thead>
        <tbody>
          {containers.map((c) => (
            <tr key={c.id} className="border-t border-neutral-800">
              <td className="px-4 py-3">{c.id}</td>
              <td className="px-4 py-3 font-mono">{c.containerNo}</td>
              <td className="px-4 py-3">{c.vessel}</td>
              <td className="px-4 py-3">{c.port}</td>
              <td className="px-4 py-3">{format(new Date(c.eta), "MMM d, HH:mm")}</td>
              <td className="px-4 py-3">
                <span
                  className={clsx(
                    "px-2 py-1 rounded text-xs",
                    c.status === "DELIVERED" && "bg-emerald-900/40 text-emerald-300",
                    c.status === "DELAYED" && "bg-amber-900/40 text-amber-300",
                    c.status === "CUSTOMS_HOLD" && "bg-rose-900/40 text-rose-300",
                    c.status === "AT_SEA" && "bg-blue-900/40 text-blue-300",
                    c.status === "IN_PORT" && "bg-neutral-800 text-neutral-300"
                  )}
                >
                  {c.status}
                </span>
              </td>
              <td className="px-4 py-3">{c.delayHours}</td>
              <td className="px-4 py-3 text-right">
                <button
                  onClick={() => deliver.mutate(c.id)}
                  disabled={c.status === "DELIVERED"}
                  className={clsx(
                    "px-3 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-sm disabled:opacity-40"
                  )}
                >
                  Mark Delivered
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
