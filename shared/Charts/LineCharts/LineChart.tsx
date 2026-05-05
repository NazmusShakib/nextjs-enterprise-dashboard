import dynamic from "next/dynamic";
import type { ApexOptions } from "apexcharts";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

type LineChartProps = {
  lineChartData?: unknown[];
  lineChartOptions?: ApexOptions | Record<string, unknown>;
};

function LineChart({ lineChartData = [], lineChartOptions = {} }: LineChartProps) {
  return (
    <ReactApexChart
      options={lineChartOptions}
      series={lineChartData as never}
      type="area"
      width="100%"
      height="100%"
    />
  );
}

export default LineChart;
