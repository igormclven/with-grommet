import { Suspense } from "react";
import { connection } from "next/server";
import { HomePage } from "@/components/home/home-page";
import { StreamingFallback } from "@/components/home/streaming-fallback";
import { StreamingPanel } from "@/components/home/streaming-panel";

async function StreamingContent() {
  await connection();
  await new Promise((resolve) => setTimeout(resolve, 700));
  return <StreamingPanel />;
}

export default function Page() {
  return (
    <HomePage
      streaming={
        <Suspense fallback={<StreamingFallback />}>
          <StreamingContent />
        </Suspense>
      }
    />
  );
}
