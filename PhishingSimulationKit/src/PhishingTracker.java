import com.sun.net.httpserver.*;
import java.io.*;
import java.net.*;
import java.util.*;
import java.nio.file.*;

public class PhishingTracker {
    private Set<String> clickedUsers = new HashSet<>();

    public void start() throws IOException {
        HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);
        server.createContext("/", this::handleClick);
        server.setExecutor(null);
        server.start();
        System.out.println("Tracker running on http://localhost:8080");
    }

    private void handleClick(HttpExchange exchange) throws IOException {
        URI requestURI = exchange.getRequestURI();
        String query = requestURI.getQuery();

        if (query != null && query.startsWith("email=")) {
            String email = URLDecoder.decode(query.substring(6), "UTF-8");
            System.out.println(email + " clicked the link.");
            clickedUsers.add(email);
            FileWriter fw = new FileWriter("log.txt", false);
            fw.write(email + " clicked at " + new Date() + "\n");
            fw.close();
        }

        String response = "Thank you! Your click has been recorded.";
        exchange.sendResponseHeaders(200, response.getBytes().length);
        OutputStream os = exchange.getResponseBody();
        os.write(response.getBytes());
        os.close();

        generateReport();
    }

    private void generateReport() {
        try {
            Set<String> allEmails = new HashSet<>(Files.readAllLines(new File("email_list.txt").toPath()));
            new ReportGenerator().generateReport(allEmails, clickedUsers);

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    // 🔥 Add this to make it executable
    public static void main(String[] args) throws IOException {
        new PhishingTracker().start();
    }
}