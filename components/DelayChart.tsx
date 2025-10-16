"use client";

import Chart from "react-apexcharts";
import { Container } from "@/lib/types";

export default function DelayChart({ containers }: { containers: Container[] }) {
  const byPort: Record<string, number[]> = {};
  containers.forEach((c) => {
    byPort[c.port] ||= [];
    byPort[c.port].push(c.delayHours);
  });

  const categories = Object.keys(byPort);
  const avg = categories.map((p) => {
    const arr = byPort[p];
    return Math.round((arr.reduce((a, b) => a + b, 0) / arr.length) * 10) / 10;
  });

  const options: ApexCharts.ApexOptions = {
    chart: { type: "line", height: 280, toolbar: { show: false } },
    stroke: { width: 3, curve: "smooth" },
    xaxis: { categories },
    dataLabels: { enabled: false },
    tooltip: { theme: "dark" },
    grid: { borderColor: "#262626" },
    yaxis: { title: { text: "Avg Delay (hrs)" } },
  };

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4">
      <div className="mb-2 font-medium">Avg Delay by Port</div>
      <Chart options={options} series={[{ name: "Avg Delay (hrs)", data: avg }]} type="line" height={280} />
    </div>
  );
}
