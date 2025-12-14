"use client"

import { useState, useEffect, useRef, useCallback } from "react";
import type { SystemMetricsMessage, ConnectionStatus } from "@/types/websocket";

const MAX_MESSAGES = 100;

interface UseWebSocketReturn {
  status: ConnectionStatus;
  messages: SystemMetricsMessage[];
  connect: (url: string) => void;
  disconnect: () => void;
  error: Error | null;
  messageCount: number;
}

export function useWebSocket(autoReconnect: boolean = false): UseWebSocketReturn {
  const [status, setStatus] = useState<ConnectionStatus>("disconnected");
  const [messages, setMessages] = useState<SystemMetricsMessage[]>([]);
  const [error, setError] = useState<Error | null>(null);
  const [messageCount, setMessageCount] = useState(0);

  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const reconnectAttemptsRef = useRef(0);
  const urlRef = useRef<string>("");
  const shouldReconnectRef = useRef(false);

  const clearReconnectTimeout = () => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }
  };

  const calculateBackoff = (attempt: number): number => {
    // Exponential backoff: 1s, 2s, 4s, 8s, max 30s
    return Math.min(1000 * Math.pow(2, attempt), 30000);
  };

  const disconnect = useCallback(() => {
    shouldReconnectRef.current = false;
    clearReconnectTimeout();

    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }

    setStatus("disconnected");
  }, []);

  const connect = useCallback((url: string) => {
    // Disconnect existing connection
    disconnect();

    urlRef.current = url;
    shouldReconnectRef.current = autoReconnect;
    setStatus("connecting");
    setError(null);

    try {
      const ws = new WebSocket(url);
      wsRef.current = ws;

      ws.onopen = () => {
        setStatus("connected");
        setError(null);
        reconnectAttemptsRef.current = 0; // Reset backoff on successful connection
        console.log("WebSocket connected");
      };

      ws.onmessage = (event) => {
        try {
          const message: SystemMetricsMessage = JSON.parse(event.data);
          setMessages((prev) => {
            const updated = [...prev, message];
            // Keep only last MAX_MESSAGES
            return updated.slice(-MAX_MESSAGES);
          });
          setMessageCount((prev) => prev + 1);
        } catch (err) {
          console.error("Failed to parse WebSocket message:", err);
        }
      };

      ws.onerror = (event) => {
        console.error("WebSocket error:", event);
        setError(new Error("WebSocket connection error"));
        setStatus("error");
      };

      ws.onclose = (event) => {
        console.log("WebSocket closed:", event.code, event.reason);
        wsRef.current = null;

        if (shouldReconnectRef.current && !event.wasClean) {
          // Attempt to reconnect with exponential backoff
          const backoff = calculateBackoff(reconnectAttemptsRef.current);
          console.log(`Reconnecting in ${backoff}ms (attempt ${reconnectAttemptsRef.current + 1})`);

          setStatus("connecting");

          reconnectTimeoutRef.current = setTimeout(() => {
            reconnectAttemptsRef.current++;
            connect(urlRef.current);
          }, backoff);
        } else {
          setStatus("disconnected");
        }
      };
    } catch (err) {
      setError(err as Error);
      setStatus("error");
      console.error("Failed to create WebSocket:", err);
    }
  }, [autoReconnect, disconnect]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      shouldReconnectRef.current = false;
      clearReconnectTimeout();
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  return {
    status,
    messages,
    connect,
    disconnect,
    error,
    messageCount,
  };
}
