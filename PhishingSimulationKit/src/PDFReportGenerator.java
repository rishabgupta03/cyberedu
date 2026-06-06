import java.io.*;
import java.util.*;

public class PDFReportGenerator {
    public static void generateReport(List<String> emails) throws IOException {
        File dir = new File("reports");
        if (!dir.exists()) dir.mkdirs();

        PrintWriter writer = new PrintWriter(new FileOutputStream("reports/report.pdf"));
        writer.println("Phishing Awareness Simulation Report");
        writer.println("----------------------------------");
        for (String email : emails) {
            writer.println("Email Sent To: " + email);
        }
        writer.close();
    }
}