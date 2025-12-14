"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import type { ConnectionStatus, WebSocketSettings } from "@/types/websocket";

interface ConnectionSettingsProps {
  settings: WebSocketSettings;
  onSettingsChange: (settings: WebSocketSettings) => void;
  onConnect: () => void;
  onDisconnect: () => void;
  status: ConnectionStatus;
}

export function ConnectionSettings({
  settings,
  onSettingsChange,
  onConnect,
  onDisconnect,
  status,
}: ConnectionSettingsProps) {
  const isConnected = status === "connected" || status === "connecting";

  return (
    <Card>
      <CardHeader>
        <CardTitle>Connection Settings</CardTitle>
        <CardDescription>Configure your WebSocket connection</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="ws-url">WebSocket URL</Label>
          <Input
            id="ws-url"
            type="text"
            placeholder="ws://localhost:8080/ws"
            value={settings.url}
            onChange={(e) =>
              onSettingsChange({ ...settings, url: e.target.value })
            }
            disabled={isConnected}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="auto-reconnect">Auto-reconnect</Label>
            <div className="text-sm text-muted-foreground">
              Automatically reconnect on disconnect
            </div>
          </div>
          <Switch
            id="auto-reconnect"
            checked={settings.autoReconnect}
            onCheckedChange={(checked) =>
              onSettingsChange({ ...settings, autoReconnect: checked })
            }
          />
        </div>

        <div className="pt-2">
          {!isConnected ? (
            <Button onClick={onConnect} className="w-full">
              Connect
            </Button>
          ) : (
            <Button
              onClick={onDisconnect}
              variant="destructive"
              className="w-full"
            >
              Disconnect
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
