import { createORPCClient, onError } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import type { RouterClient } from "@orpc/server";
import { headers } from "next/headers";

const IGNORED_FORWARD_HEADERS = new Set([
  "content-length",
  "transfer-encoding",
  "content-type",
]);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
// type ExampleRouter = any;

const link = new RPCLink({
  //   url: `https://api.example.com/rpc`,
  url: "https://app.lahuta.org/public/ahmed/rpc",
  interceptors: [
    onError((error) => {
      console.error(error);
    }),
  ],
  headers: async () => {
    const incoming = await headers();
    const filtered = new Headers();

    incoming.forEach((value, key) => {
      if (IGNORED_FORWARD_HEADERS.has(key)) {
        return;
      }
      filtered.set(key, value);
    });

    return filtered;
  },
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const api: RouterClient<any> = createORPCClient(link);
