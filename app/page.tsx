"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Container } from "@/lib/types";
import StatusChart from "@/components/StatusChart";
import DelayChart from "@/components/DelayChart";
import ContainerTable from "@/components/ContainerTable";
import RealtimeControls from "@/components/RealtimeControls";

export default function Page() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["containers"],
    queryFn: async () => {
      const res = await axios.get<{ data: Container[] }>("/api/containers");
      return res.data.data;
    },
    refetchOnWindowFocus: false,
  });

  return (
    <div className="space-y-6">
      <section className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-lg font-semibold">Operations Dashboard</h2>
        <RealtimeControls />
      </section>

      {isLoading && <div className="text-neutral-300">Loading containers…</div>}
      {isError && <div className="text-rose-300">Failed to load containers.</div>}

      {data && (
        <>
          <section className="grid md:grid-cols-2 gap-6">
            <StatusChart containers={data} />
            <DelayChart containers={data} />
          </section>

          <section>
            <div className="mb-2 font-medium">All Containers</div>
            <ContainerTable containers={data} />
          </section>
        </>
      )}
    </div>
  );
}
