// TODO: client component version not working with rsc yet, server component version works
// trying to make a solution that works for both

// "use client"

// import { trpc } from "@/trpc/client";
import { HydrateClient, trpc } from "@/trpc/server";
import { PageClient } from "./client";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

export default async function Home() {
  // const { data } = trpc.hello.useQuery({ text: "from tRPC, it is client component" });
  // const data = await trpc.hello({text: "from tRPC, it is server component"});

  // from tRPC, it is hybrid solution - working with client and server components
  void trpc.hello.prefetch({ text: "Relative configuration like provide ID from db to fetch the video... should match with (home)/client.tsx" });

  return (
    // HydrateClient -  from trpc/server
    <HydrateClient>
      {/* // Suspense - from react */}
      <Suspense fallback={<p>Loading..., from app/(home)/page.tsx</p>}>
        {/* Client component says: {data?.greeting} */}
        {/* from react-error-boundry */}
        <ErrorBoundary fallback={<p>Error... (from app/(home)/page.tsx)</p>}>
          <PageClient />
        </ErrorBoundary>
      </Suspense>
    </HydrateClient>
  );
}
