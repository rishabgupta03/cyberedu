import java.util.*;
import javax.mail.*;
import javax.mail.internet.*;

public class SMTPSender {
    public static void sendEmail(String to, String phishingLink) {
        final String username = "pokhriyalmansi05@gmail.com"; // Your Gmail
        final String password = "rdqg yczz elsk icox";         // Gmail App Password

        Properties props = new Properties();
        props.put("mail.smtp.auth", "true");
        props.put("mail.smtp.starttls.enable", "true");
        props.put("mail.smtp.host", "smtp.gmail.com");
        props.put("mail.smtp.port", "587");

        Session session = Session.getInstance(props, new Authenticator() {
            protected PasswordAuthentication getPasswordAuthentication() {
                return new PasswordAuthentication(username, password);
            }
        });

        try {
            Message message = new MimeMessage(session);
            message.setFrom(new InternetAddress("support@secure-verify.com")); // Looks more legit
            message.setRecipients(Message.RecipientType.TO, InternetAddress.parse(to));
            message.setSubject("⚠️ Verify your access to avoid suspension");

            // Create HTML email content
            String htmlContent = "<html><body>"
                + "<h2 style='color: #2c3e50;'>Security Notice me</h2>"
                + "<p>Hello,</p>"
                + "<p>We detected a login attempt from a new device. Please verify your identity to continue using your account.</p>"
                + "<p><a href='" + phishingLink + "' style='padding: 10px 20px; background-color: #3498db; color: white; text-decoration: none; border-radius: 5px;'>Verify Now</a></p>"
                + "<br><p style='font-size: 12px; color: gray;'>This is an automated message. Do not reply.</p>"
                + "</body></html>";

            // Create multipart to support HTML
            MimeBodyPart mimeBodyPart = new MimeBodyPart();
            mimeBodyPart.setContent(htmlContent, "text/html; charset=utf-8");

            Multipart multipart = new MimeMultipart();
            multipart.addBodyPart(mimeBodyPart);

            message.setContent(multipart);

            Transport.send(message);
            System.out.println("✅ Email sent successfully to " + to);

        } catch (MessagingException e) {
            e.printStackTrace();
        }
    }
}
