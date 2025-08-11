const serve = Bun.serve({
    port: 3000,
    fetch(req) {
        return new Response("Hello from Bun!");
    },
})

console.log(`Server running on http://localhost:${serve.port}`);
