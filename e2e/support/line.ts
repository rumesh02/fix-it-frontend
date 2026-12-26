import { createServer, request } from "node:http";
import type { AddressInfo } from "node:net";

/** An answer the server has given and the browser hasn't got yet. */
export type Answer = { status: number; deliver: () => void };

/**
 * The line between a test's browser and the site (a web proxy), on which the test decides when an answer arrives:
 * like a slow connection, but always at the same moment. The server has done its work by then, so a page can be left
 * between the two. (Playwright's own page.route would do the browser's part itself, cookies included.)
 */
export async function openLine() {
  const held = new Map<string, Answer[]>();

  const proxy = createServer((incoming, outgoing) => {
    // A proxy is sent the whole address.
    const url = new URL(incoming.url!);
    const answers = incoming.method === "OPTIONS" ? undefined : held.get(url.pathname);
    const onward = request(url, { method: incoming.method, headers: incoming.headers }, (answer) => {
      const deliver = () => {
        if (outgoing.destroyed) return;
        outgoing.writeHead(answer.statusCode!, answer.headers);
        answer.pipe(outgoing);
      };
      if (answers) answers.push({ status: answer.statusCode!, deliver });
      else deliver();
    });
    // Either side hanging up ends the other.
    onward.on("error", () => outgoing.destroy());
    outgoing.on("close", () => onward.destroy());
    incoming.pipe(onward);
  });
  await new Promise<void>((resolve) => proxy.listen(0, "127.0.0.1", resolve));

  return {
    server: `http://127.0.0.1:${(proxy.address() as AddressInfo).port}`,
    /** Keeps back the answers to this path, in the order the server gives them, until they are delivered. */
    hold(path: string) {
      const answers: Answer[] = [];
      held.set(path, answers);
      return {
        answers,
        /** Later answers go straight through again; the ones kept back stay so. */
        stop: () => void held.delete(path),
      };
    },
    close() {
      proxy.closeAllConnections();
      return new Promise((resolve) => proxy.close(resolve));
    },
  };
}

export type Line = Awaited<ReturnType<typeof openLine>>;
