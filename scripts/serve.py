#!/usr/bin/env python3
"""Dev preview server for House of Tendulkar's.
Serves the repo root with correct MIME types and Cache-Control: no-cache
so browsers never show stale images during development."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache, must-revalidate")
        self.send_header("Expires", "0")
        super().end_headers()

    def log_message(self, fmt, *args):
        print("[serve]", self.address_string(), fmt % args)

if __name__ == "__main__":
    addr = ("0.0.0.0", 8080)
    print(f"Serving on http://{addr[0]}:{addr[1]}")
    ThreadingHTTPServer(addr, Handler).serve_forever()
