# Static server for the prototypes that tells the browser never to cache, so edits show on reload
import http.server, functools, sys
class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()
port = int(sys.argv[1]) if len(sys.argv) > 1 else 5173
http.server.ThreadingHTTPServer(('127.0.0.1', port), functools.partial(NoCache, directory='.')).serve_forever()
