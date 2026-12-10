"use client";

import { useState } from "react";
import { sensorDatasets, type SensorKey } from "@/lib/measurements";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function SensorChart() {
  const [sensor, setSensor] = useState<SensorKey>("LM35");
  const [sampleCount, setSampleCount] = useState<number>(13);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const dataset = sensorDatasets[sensor];
  const visibleValues = dataset.values.slice(0, sampleCount);
  const safeIndex = Math.min(selectedIndex, visibleValues.length - 1);

  const minVal = Math.min(...visibleValues);
  const maxVal = Math.max(...visibleValues);
  const avgVal = (
    visibleValues.reduce((sum, val) => sum + val, 0) / visibleValues.length
  ).toFixed(1);

  const width = 640;
  const height = 220;
  const padX = 36;
  const padY = 28;
  const range = maxVal - minVal || 1;

  const points = visibleValues.map((value, idx) => {
    const x =
      padX +
      (idx / Math.max(visibleValues.length - 1, 1)) * (width - padX * 2);
    const y =
      height -
      padY -
      ((value - minVal) / range) * (height - padY * 2);
    return { x, y, value };
  });

  const polylinePoints = points.map((pt) => `${pt.x},${pt.y}`).join(" ");

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle className="text-xl">Số liệu đo cảm biến</CardTitle>
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            {dataset.label} · Trung bình ({visibleValues.length} mẫu): {avgVal}{" "}
            {dataset.unit}
          </p>
        </div>

        <div className="flex gap-2">
          {(["LM35", "LDR"] as SensorKey[]).map((key) => (
            <Button
              key={key}
              type="button"
              size="sm"
              variant={sensor === key ? "default" : "outline"}
              onClick={() => {
                setSensor(key);
                setSelectedIndex(0);
              }}
            >
              {key}
            </Button>
          ))}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="overflow-x-auto">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label={`Biểu đồ đường số liệu cảm biến ${dataset.id}`}
            className="h-56 w-full min-w-[420px]"
          >
            <text
              x={padX}
              y={16}
              className="fill-muted-foreground font-mono text-[11px]"
            >
              Max: {maxVal} {dataset.unit}
            </text>
            <text
              x={padX}
              y={height - 6}
              className="fill-muted-foreground font-mono text-[11px]"
            >
              Min: {minVal} {dataset.unit}
            </text>

            <line
              x1={padX}
              y1={padY}
              x2={padX}
              y2={height - padY}
              stroke="currentColor"
              className="text-border"
            />
            <line
              x1={padX}
              y1={height - padY}
              x2={width - padX}
              y2={height - padY}
              stroke="currentColor"
              className="text-border"
            />

            <polyline
              fill="none"
              stroke="#06b6d4"
              strokeWidth="2.5"
              points={polylinePoints}
            />

            {points.map((pt, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <g key={idx}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isSelected ? 6 : 4}
                    fill={isSelected ? "#f59e0b" : "#06b6d4"}
                    stroke={isSelected ? "#ffffff" : "none"}
                    strokeWidth={isSelected ? 1.5 : 0}
                    className="cursor-pointer transition-all"
                    onClick={() => setSelectedIndex(idx)}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
            <span>Số điểm ({sampleCount}):</span>
            <input
              type="range"
              min={3}
              max={dataset.values.length}
              value={sampleCount}
              onChange={(e) => setSampleCount(Number(e.target.value))}
              className="accent-cyan-500"
            />
          </label>

          <p className="font-mono text-xs text-muted-foreground">
            Điểm đang chọn #{safeIndex + 1}:{" "}
            <span className="font-semibold text-cyan-600 dark:text-cyan-400">
              {visibleValues[safeIndex]} {dataset.unit}
            </span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}