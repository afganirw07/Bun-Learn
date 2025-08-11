import figlet from "figlet";
const server = Bun.serve({
    port: 3000,
    fetch(req) {
        const url = new URL(req.url);

        if (url.pathname == '/') {
            const body = figlet.textSync("Hello via Bun! Are you learning Bun Afgan?");
            return new Response(body);
        }

        if (url.pathname == '/about') {
            const body = figlet.textSync("This is the about page!");
            return new Response(body);
        }

        if (url.pathname == '/contact') {
            return new Response("This is the contact page!");
        }

        return new Response("404 Not Found");
    }
})

console.log(`Listening on http://localhost: ${server.port}`);
