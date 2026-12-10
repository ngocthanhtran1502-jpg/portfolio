export type SensorKey = "LM35" | "LDR";

export type SensorDataset = {
  id: SensorKey;
  label: string;
  unit: string;
  values: number[];
};

export const sensorDatasets: Record<SensorKey, SensorDataset> = {
  LM35: {
    id: "LM35",
    label: "LM35 · nhiệt độ",
    unit: "°C",
    values: [26.1, 26.4, 27.0, 28.2, 29.6, 31.1, 32.7, 33.9, 34.2, 33.6, 32.0, 30.3, 28.8],
  },
  LDR: {
    id: "LDR",
    label: "LDR · độ rọi sáng",
    unit: "lux",
    values: [310, 340, 390, 460, 540, 620, 710, 760, 740, 680, 590, 490, 410],
  },
};