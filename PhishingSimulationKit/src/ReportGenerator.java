import java.io.*;
import java.util.*;

public class ReportGenerator {
    public void generateReport(Set<String> allEmails, Set<String> clickedEmails) throws IOException {
        // File report = new File("reports/report.pdf");
        String timestamp = new java.text.SimpleDateFormat("yyyyMMdd_HHmmss").format(new Date());
File report = new File("reports/report_" + timestamp + ".pdf");

if (report.exists()) report.delete();

        File dir = new File("reports");
        if (!dir.exists()) dir.mkdirs();
        

        PrintWriter writer = new PrintWriter(new FileOutputStream("reports/report.pdf"));
        writer.println("Phishing Simulation Report");
        writer.println("---------------------------");

        for (String email : allEmails) {
            if (clickedEmails.contains(email)) {
                writer.println(email + " - CLICKED");
            } else {
                writer.println(email + " - NOT CLICKED");
            }
        }

        writer.close();
    }
}