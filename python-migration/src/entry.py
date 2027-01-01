from urllib.parse import urlparse

from workers import Response, WorkerEntrypoint


class Default(WorkerEntrypoint):
    async def fetch(self, request):
        parsed = urlparse(request.url)
        path = parsed.path or "/"

        if path == "/api/python/health":
            return Response.json(
                {
                    "ok": True,
                    "service": "technoryn-ai-website",
                    "runtime": "python-workers",
                    "stage": "isolated-migration",
                    "production": False,
                },
                headers={"Cache-Control": "no-store"},
            )

        # Serve the repository's existing static files without rewriting them.
        # This keeps HTML, CSS, images, icons, manifests, and other assets intact.
        if request.method in ("GET", "HEAD"):
            return await self.env.ASSETS.fetch(request)

        return Response.json(
            {"error": "method_not_allowed"},
            status=405,
            headers={"Allow": "GET, HEAD"},
        )
