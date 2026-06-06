import java.io.*;
import java.util.*;

public class EmailManager {
    private static final String EMAIL_LIST_FILE = "email_list.txt";

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        
        // Existing emails (only needed once to initialize the file)
        initializeEmailList();

        System.out.print("Enter a new email address to add: ");
        String newEmail = scanner.nextLine().trim();

        if (isValidEmail(newEmail)) {
            appendEmailToFile(newEmail);
            System.out.println("✅ Email added successfully: " + newEmail);
        } else {
            System.out.println("❌ Invalid email format. Please try again.");
        }

        scanner.close();
    }

    private static void initializeEmailList() {
        try (PrintWriter writer = new PrintWriter(new FileWriter(EMAIL_LIST_FILE))) {
            writer.println("guptarishab851@gmail.com");
            writer.println("pokhriyalmansi378@gmail.com");
            writer.println("guptarishab1009@gmail.com");
            writer.println("pokhriyalmansi05@gmail.com");
            writer.println("temporary0709@gmail.com");

        } catch (IOException e) {
            System.out.println("Error initializing email list: " + e.getMessage());
        }
    }

    private static void appendEmailToFile(String email) {
    List<String> existingEmails = getEmailList(EMAIL_LIST_FILE);

    // Convert email to lowercase for comparison
    String emailLower = email.toLowerCase();

    if (existingEmails.contains(emailLower)) {
        System.out.println("⚠️ Email already exists in the list: " + email);
        return;
    }

    try (PrintWriter writer = new PrintWriter(new FileWriter(EMAIL_LIST_FILE, true))) {
        writer.println(emailLower); // Save in lowercase
        System.out.println("✅ Email added successfully: " + email);
    } catch (IOException e) {
        System.out.println("Error writing to email list: " + e.getMessage());
    }
}


    private static boolean isValidEmail(String email) {
        // Simple regex for basic validation
        return email.matches("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$");
    }

    // ✅ New method: getEmailList
    public static List<String> getEmailList(String fileName) {
        List<String> emailList = new ArrayList<>();
        try (BufferedReader reader = new BufferedReader(new FileReader(fileName))) {
            String line;
            while ((line = reader.readLine()) != null) {
                if (!line.trim().isEmpty()) {
                    emailList.add(line.trim());
                }
            }
        } catch (IOException e) {
            System.out.println("Error reading email list: " + e.getMessage());
        }
        return emailList;
    }
    
}
