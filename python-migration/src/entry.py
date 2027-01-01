from workers import Response, WorkerEntrypoint

class Default(WorkerEntrypoint):
    async def fetch(self, request):
        url = request.url
        path = url.split("?", 1)[0].rstrip("/") or "/"

        if path == "/api/python/health":
            return Response.json({
                "ok": True,
                "service": "technoryn-ai-website-python-migration",
                "stage": "isolated-migration",
                "production": False,
            })

        return Response.json({
            "error": "route_not_found",
            "message": "This isolated Python migration service is not connected to the live website.",
        }, status=404)
