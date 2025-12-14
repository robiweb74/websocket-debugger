"use client"

import { useWebSocket } from "@/hooks/use-websocket";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { ConnectionSettings } from "@/components/websocket/connection-settings";
import { StatusBar } from "@/components/websocket/status-bar";
import { MessageDisplay } from "@/components/websocket/message-display";
import type { WebSocketSettings } from "@/types/websocket";

export default function Home() {
  // Load settings from localStorage
  const [settings, setSettings] = useLocalStorage<WebSocketSettings>(
    "ws-settings",
    {
      url: "ws://localhost:8080/ws",
      autoReconnect: true,
    }
  );

  // WebSocket hook
  const { status, messages, connect, disconnect, messageCount } = useWebSocket(
    settings.autoReconnect
  );

  const handleConnect = () => {
    connect(settings.url);
  };

  const handleDisconnect = () => {
    disconnect();
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight mb-2">
            WebSocket Debugger
          </h1>
          <p className="text-muted-foreground">
            Real-time WebSocket debugging tool with system metrics
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Settings */}
          <div className="lg:col-span-1 space-y-6">
            <ConnectionSettings
              settings={settings}
              onSettingsChange={setSettings}
              onConnect={handleConnect}
              onDisconnect={handleDisconnect}
              status={status}
            />
          </div>

          {/* Right Column - Status & Messages */}
          <div className="lg:col-span-2 space-y-6">
            <StatusBar status={status} messageCount={messageCount} />
            <MessageDisplay messages={messages} />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p>Built with Next.js, Rust, and shadcn/ui</p>
        </div>
      </div>
    </main>
  );
}
