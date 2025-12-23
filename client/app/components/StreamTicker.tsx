'use client';

import { useEffect, useState } from 'react';

interface StreamEvent {
  sequence: number;
  timestamp: number;
  message: string;
}

export default function StreamTicker() {
  const [events, setEvents] = useState<StreamEvent[]>([]);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';
    const eventSource = new EventSource(`${apiUrl}/api/stream`);

    eventSource.onopen = () => {
      setIsConnected(true);
    };

    eventSource.onmessage = (event) => {
      const data: StreamEvent = JSON.parse(event.data);
      setEvents((prev) => [data, ...prev].slice(0, 10)); // Keep last 10 events
    };

    eventSource.onerror = () => {
      setIsConnected(false);
      eventSource.close();
    };

    return () => {
      eventSource.close();
    };
  }, []);

  return (
    <div className="w-full max-w-2xl">
      <div className="mb-4 flex items-center gap-2">
        <div
          className={`h-3 w-3 rounded-full ${
            isConnected ? 'bg-green-500' : 'bg-red-500'
          }`}
        />
        <span className="text-sm text-zinc-600 dark:text-zinc-400">
          {isConnected ? 'Connected' : 'Disconnected'}
        </span>
      </div>

      <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="mb-3 text-lg font-semibold">Live Stream Ticker</h2>
        <div className="space-y-2">
          {events.length === 0 ? (
            <p className="text-sm text-zinc-500">Waiting for events...</p>
          ) : (
            events.map((event, index) => (
              <div
                key={`${event.sequence}-${index}`}
                className="rounded bg-zinc-50 p-2 text-sm dark:bg-zinc-800"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{event.message}</span>
                  <span className="text-xs text-zinc-500">
                    #{event.sequence}
                  </span>
                </div>
                <div className="mt-1 text-xs text-zinc-400">
                  {new Date(event.timestamp).toLocaleTimeString()}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

