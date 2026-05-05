import dynamic from "next/dynamic";
import type { ApexOptions } from "apexcharts";

const Chart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

type BarChartProps = {
  barChartData?: unknown[];
  barChartOptions?: ApexOptions | Record<string, unknown>;
};

function BarChart({ barChartData = [], barChartOptions = {} }: BarChartProps) {
  return (
    <Chart
      options={barChartOptions}
      series={barChartData as never}
      type="bar"
      width="100%"
      height="100%"
    />
  );
}

export default BarChart;
