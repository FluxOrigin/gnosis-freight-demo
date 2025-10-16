"use client";

import Chart from "react-apexcharts";
import { Container } from "@/lib/types";

export default function StatusChart({ containers }: { containers: Container[] }) {
  const counts = { IN_PORT: 0, AT_SEA: 0, CUSTOMS_HOLD: 0, DELAYED: 0, DELIVERED: 0 };
  containers.forEach((c) => (counts[c.status] += 1));

  const series = [{ name: "Containers", data: Object.values(counts) }];
  const options: ApexCharts.ApexOptions = {
    chart: { type: "bar", height: 280, toolbar: { show: false } },
    xaxis: { categories: ["IN_PORT", "AT_SEA", "CUSTOMS_HOLD", "DELAYED", "DELIVERED"] },
    dataLabels: { enabled: false },
    grid: { borderColor: "#262626" },
    tooltip: { theme: "dark" },
  };

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4">
      <div className="mb-2 font-medium">Status Distribution</div>
      <Chart options={options} series={series} type="bar" height={280} />
    </div>
  );
}
