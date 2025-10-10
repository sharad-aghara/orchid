"use client"

import { trpc } from "@/trpc/client";

export const PageClient = () => {
    const [data] = trpc.hello.useSuspenseQuery({
        text: "Relative configuration like provide ID from db to fetch the video... should match with (home)/page.tsx"
    });

    // // this will be slower than useSuspenseQuery
    // const { data, isLoading } = trpc.hello.useQuery({
    //     text: "Sharad... (home)/client.tsx"
    // })
    
    return (
        <div>
            Page Client: {data.greeting}
        </div>
    );
};