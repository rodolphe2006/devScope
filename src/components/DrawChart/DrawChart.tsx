"use client";
import style from "./drawChart.module.css";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface Props {
  data: {
    year: string;
    repositories: number;
    names: string[];
  }[];
}

function DrawChart({ data }: Props) {
  return (
    <div className={style.chartcontainer}>
      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={data} margin={{ top: 18, right: 14, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="repoGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7dd3fc" stopOpacity={1} />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity={0.45} />
            </linearGradient>
            <linearGradient id="repoFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.32} />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity={0.02} />
            </linearGradient>
          </defs>

          {/* Keep the chart aligned with the app's dark glass theme and cyan accents. */}
          <CartesianGrid
            stroke="rgba(125, 211, 252, 0.18)"
            strokeDasharray="4 8"
            vertical={false}
          />

          <XAxis
            dataKey="year"
            tickLine={false}
            axisLine={false}
            tick={{ fill: "rgba(241, 241, 241, 0.72)", fontSize: 12, fontFamily: "var(--second-font)" }}
          />

          <YAxis
            allowDecimals={false}
            tickLine={false}
            axisLine={false}
            tick={{ fill: "rgba(241, 241, 241, 0.6)", fontSize: 12, fontFamily: "var(--second-font)" }}
          />

          <Tooltip
            cursor={{ stroke: "rgba(125, 211, 252, 0.45)", strokeWidth: 1 }}
            content={({ active, payload }) => {
              if (!active || !payload || !payload.length) {
                return null;
              }

              const point = payload[0].payload;

              return (
                <div className={style.tooltip}>
                  <p className={style.tooltipYear}>{point.year}</p>
                  <p className={style.tooltipValue}>{point.repositories} repositories</p>
                  <ul className={style.tooltipList}>
                    {point.names.map((name: string) => (
                      <li key={name}>{name}</li>
                    ))}
                  </ul>
                </div>
              );
            }}
          />

          {/* A softer, more premium trend line than the default stark Recharts line. */}
          <Area
            type="monotone"
            dataKey="repositories"
            stroke="url(#repoGlow)"
            strokeWidth={3}
            fill="url(#repoFill)"
            animationDuration={900}
            dot={false}
            activeDot={{ r: 6, fill: "#f1f1f1", stroke: "#38bdf8", strokeWidth: 3 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default DrawChart;
