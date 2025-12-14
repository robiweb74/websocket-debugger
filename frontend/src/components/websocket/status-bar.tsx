"use client"

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { ConnectionStatus } from "@/types/websocket";
import { Activity, Wifi, WifiOff, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatusBarProps {
  status: ConnectionStatus;
  messageCount: number;
}

export function StatusBar({ status, messageCount }: StatusBarProps) {
  const getStatusConfig = () => {
    switch (status) {
      case "connected":
        return {
          variant: "default" as const,
          icon: Wifi,
          text: "Connected",
          className: "bg-green-500/20 border-green-500 text-green-700 dark:text-green-400 animate-pulse",
          iconClassName: "text-green-700 dark:text-green-400",
        };
      case "connecting":
        return {
          variant: "secondary" as const,
          icon: Activity,
          text: "Connecting...",
          className: "bg-yellow-500/20 border-yellow-500 text-yellow-700 dark:text-yellow-400 animate-pulse",
          iconClassName: "text-yellow-700 dark:text-yellow-400 animate-spin",
        };
      case "disconnected":
        return {
          variant: "outline" as const,
          icon: WifiOff,
          text: "Disconnected",
          className: "bg-gray-500/20 border-gray-500 text-gray-700 dark:text-gray-400",
          iconClassName: "text-gray-700 dark:text-gray-400",
        };
      case "error":
        return {
          variant: "destructive" as const,
          icon: AlertCircle,
          text: "Error",
          className: "bg-red-500/20 border-red-500 text-red-700 dark:text-red-400",
          iconClassName: "text-red-700 dark:text-red-400",
        };
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;

  return (
    <Card className={cn("p-4", status === "connected" && "shadow-green-500/20 shadow-lg")}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Badge variant={config.variant} className={config.className}>
            <Icon className={cn("h-3 w-3 mr-1", config.iconClassName)} />
            {config.text}
          </Badge>
          {status === "connected" && (
            <span className="text-sm text-muted-foreground">
              {messageCount} {messageCount === 1 ? "message" : "messages"} received
            </span>
          )}
        </div>
        {status === "connected" && (
          <div className="flex items-center gap-1">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-muted-foreground">Live</span>
          </div>
        )}
      </div>
    </Card>
  );
}
