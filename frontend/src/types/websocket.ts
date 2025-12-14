export interface MetricsData {
  cpu_usage: number;
  memory_used: number;
  memory_total: number;
  memory_percent: number;
  uptime: number;
}

export interface SystemMetricsMessage {
  type: "metrics";
  timestamp: number;
  data: MetricsData;
  message_id: string;
}

export type ConnectionStatus = "disconnected" | "connecting" | "connected" | "error";

export interface WebSocketSettings {
  url: string;
  autoReconnect: boolean;
}
