import Article from "@/components/Article";
import { posts } from "../posts";

const post = posts.find((p) => p.slug === "realtime-notifications-sse-nextjs");

export const metadata = {
  title: post.title,
  description: post.description,
  alternates: { canonical: `/blog/${post.slug}` },
  openGraph: { type: "article", url: `/blog/${post.slug}`, publishedTime: post.date },
};

export default function Page() {
  return (
    <Article eyebrow={`Blog · ${post.date}`} title={post.title} intro={post.description}>
      <p>
        At Famous Drive I built TaskFlow, an internal task management app. Managers assign daily, one-off and recurring
        tasks, and people need to see a new assignment, a comment or a &quot;sent back for changes&quot; the moment it
        happens. My first thought was WebSockets. I shipped Server-Sent Events (SSE) instead.
      </p>

      <h2>Why SSE instead of WebSockets</h2>
      <p>
        Notifications only flow one way: server to browser. The browser already talks to the server through normal
        requests and server actions. SSE covers that one-way stream with:
      </p>
      <ul>
        <li>a plain HTTP response, so cookies, auth and proxies work as usual;</li>
        <li>automatic reconnects built into the browser&apos;s <code>EventSource</code>;</li>
        <li>no extra server or library, just a Next.js route handler.</li>
      </ul>

      <h2>The route handler</h2>
      <p>
        The handler checks the session, subscribes the user to an in-memory event bus, and writes each event to a
        stream. A simplified version:
      </p>
      <pre><code>{`// app/api/stream/route.js
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request) {
  const user = await getSession();
  if (!user) return new Response("Unauthorized", { status: 401 });

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      const send = (text) => controller.enqueue(encoder.encode(text));

      const unsubscribe = subscribe(user.id, (event) =>
        send(\`event: \${event.type}\\ndata: \${JSON.stringify(event)}\\n\\n\`)
      );
      // Comment lines keep proxies from closing an idle connection.
      const ping = setInterval(() => send(": ping\\n\\n"), 25000);

      request.signal.addEventListener("abort", () => {
        clearInterval(ping);
        unsubscribe();
        controller.close();
      });
      send("retry: 5000\\n\\n"); // reconnect after 5s if dropped
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}`}</code></pre>
      <p>Three details that matter in production:</p>
      <ul>
        <li><b>Keep-alive pings.</b> Proxies and tunnels close connections that look idle. A comment line every 25 seconds keeps it open.</li>
        <li><b>Clean up on abort.</b> When the tab closes, stop the timer and unsubscribe, or every visit leaks a listener.</li>
        <li><b>Tell the browser how long to wait</b> before reconnecting with <code>retry:</code>, so a server restart doesn&apos;t cause a reconnect storm.</li>
      </ul>

      <h2>The client</h2>
      <pre><code>{`useEffect(() => {
  const es = new EventSource("/api/stream");
  es.addEventListener("notification", () => refreshFeed());
  return () => es.close();
}, []);`}</code></pre>

      <h2>The catch: serverless</h2>
      <p>
        The event bus lives in the memory of one server process. On serverless hosting, the request that creates a
        notification and the open stream can run on different instances, so the event never arrives. The route
        handles this honestly: on serverless it returns <code>204 No Content</code>, which tells{" "}
        <code>EventSource</code> to stop reconnecting, and the notification bell falls back to a slow poll.
      </p>
      <p>
        For alerts when the app isn&apos;t open at all, the app also supports Web Push, so a notification can arrive even
        with the tab closed.
      </p>

      <h2>When I would use WebSockets</h2>
      <p>
        If the browser had to send a constant stream back too, such as live collaborative editing, chat with typing
        indicators, or multiplayer state, WebSockets (or a hosted service) would be the right tool. For server-to-user
        notifications, SSE was less code and fewer moving parts.
      </p>
    </Article>
  );
}
