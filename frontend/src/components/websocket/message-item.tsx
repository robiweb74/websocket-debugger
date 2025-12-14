"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { SystemMetricsMessage } from "@/types/websocket";
import { Cpu, HardDrive, Clock, Hash } from "lucide-react";

interface MessageItemProps {
  message: SystemMetricsMessage;
}

export function MessageItem({ message }: MessageItemProps) {
  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString();
  };

  const formatUptime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours}h ${minutes}m ${secs}s`;
  };

  return (
    <Card className="mb-3 transition-all hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="text-xs">
            <Hash className="h-3 w-3 mr-1" />
            {message.message_id.slice(0, 8)}
          </Badge>
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {formatTimestamp(message.timestamp)}
          </span>
        </div>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-4 text-sm">
        <div className="flex items-center gap-2">
          <Cpu className="h-4 w-4 text-blue-500" />
          <div>
            <div className="text-xs text-muted-foreground">CPU Usage</div>
            <div className="font-semibold">{message.data.cpu_usage.toFixed(2)}%</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <HardDrive className="h-4 w-4 text-purple-500" />
          <div>
            <div className="text-xs text-muted-foreground">Memory</div>
            <div className="font-semibold">
              {message.data.memory_percent.toFixed(2)}%
            </div>
          </div>
        </div>

        <div className="col-span-2 pt-2 border-t">
          <div className="text-xs text-muted-foreground">Memory Details</div>
          <div className="font-mono text-xs">
            {message.data.memory_used.toFixed(1)} MB / {message.data.memory_total.toFixed(0)} MB
          </div>
        </div>

        <div className="col-span-2">
          <div className="text-xs text-muted-foreground">Uptime</div>
          <div className="font-mono text-xs">{formatUptime(message.data.uptime)}</div>
        </div>
      </CardContent>
    </Card>
  );
}
