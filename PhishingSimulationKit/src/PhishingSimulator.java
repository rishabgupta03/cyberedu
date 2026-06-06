import java.util.List;
import java.net.URLEncoder;

public class PhishingSimulator {
    public static void main(String[] args) {
        try {
            String ngrokURL = NgrokFetcher.fetchNgrokURL();

            if (ngrokURL == null) {
                System.out.println("❌ Cannot proceed without ngrok URL!");
                return;
            }

            System.out.println("✅ Tracker running on " + ngrokURL);

            List<String> emailList = EmailManager.getEmailList("email_list.txt");

            for (String email : emailList) {
                String phishingLink = ngrokURL + "?email=" + URLEncoder.encode(email, "UTF-8");

                System.out.println("Sending email to: " + email);
                System.out.println("Phishing Link: " + phishingLink);

                SMTPSender.sendEmail(email, phishingLink);

                // Delay to avoid sending too fast
                Thread.sleep(2000);
            }

            PDFReportGenerator.generateReport(emailList);
            System.out.println("✅ Report generated at reports/report.pdf");

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}