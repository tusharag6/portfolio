const capabilities = [
  { domain: "Web and mobile", tools: "TypeScript, React, Next.js, React Native, Tailwind CSS" },
  { domain: "Backend and data", tools: "Node.js, Express, Spring Boot, PostgreSQL, MongoDB" },
  { domain: "Real-time collaboration", tools: "Yjs, WebSockets, Konva, Rough.js" },
  { domain: "Cryptography", tools: "Java 21, JPBC, attribute-based encryption, AES" },
];

export default function TechStack() {
  return (
    <section id="stack" className="mb-14 grid scroll-mt-10 gap-6 pb-14 md:grid-cols-3 md:gap-8">
      <h2 className="text-2xl font-semibold tracking-tight">Technical stack</h2>
      <dl className="divide-y divide-border md:col-span-2">
        {capabilities.map(({ domain, tools }) => (
          <div key={domain} className="py-4 first:pt-0 last:pb-0">
            <dt className="font-medium">{domain}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{tools}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
