"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageItem } from "./message-item";
import type { SystemMetricsMessage } from "@/types/websocket";
import { useEffect, useRef } from "react";

interface MessageDisplayProps {
  messages: SystemMetricsMessage[];
}

export function MessageDisplay({ messages }: MessageDisplayProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Messages</CardTitle>
        <CardDescription>
          Real-time WebSocket messages ({messages.length} total)
        </CardDescription>
      </CardHeader>
      <CardContent>
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-64 text-muted-foreground">
            No messages yet. Connect to start receiving data.
          </div>
        ) : (
          <ScrollArea className="h-[600px] pr-4">
            <div ref={scrollRef}>
              {messages.map((message) => (
                <MessageItem key={message.message_id} message={message} />
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}
