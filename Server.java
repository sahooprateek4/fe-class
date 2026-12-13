import com.sun.net.httpserver.HttpServer;
import java.net.InetSocketAddress;
import java.nio.file.*;
import java.util.Map;

public class Server {
    public static void main(String[] args) throws Exception {
        var types = Map.of("/index.html", "text/html", "/style.css", "text/css",
                           "/app.js", "text/javascript");
        var server = HttpServer.create(new InetSocketAddress("127.0.0.1", 8080), 0);
        server.createContext("/", exchange -> {
            try (exchange) {
                String path = exchange.getRequestURI().getPath();
                if (path.equals("/")) path = "/index.html";
                if (!types.containsKey(path)) {
                    exchange.sendResponseHeaders(404, -1);
                    return;
                }
                byte[] body = Files.readAllBytes(Path.of("public", path.substring(1)));
                exchange.getResponseHeaders().set("Content-Type", types.get(path) + "; charset=utf-8");
                exchange.sendResponseHeaders(200, body.length);
                exchange.getResponseBody().write(body);
            }
        });
        server.start();
        System.out.println("Open http://127.0.0.1:8080");
    }
}
