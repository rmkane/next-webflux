import StreamTicker from '@/app/components/StreamTicker';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-7xl flex-col items-center py-16 px-8">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-semibold text-black dark:text-zinc-50">
            Live Stock Ticker
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            Real-time stock updates powered by WebFlux
          </p>
        </div>
        <StreamTicker />
      </main>
    </div>
  );
}
