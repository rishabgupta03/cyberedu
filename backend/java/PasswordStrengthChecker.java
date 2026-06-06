import java.util.Scanner;

public class PasswordStrengthChecker {

    // Method to check the strength of a password
    public static String checkPasswordStrength(String password, String username) {
        StringBuilder feedback = new StringBuilder();
        int criteriaCount = 0;
        int totalCriteria = 9; // Total criteria for a strong password

        if (password.length() >= 12) {
            criteriaCount++;
        } else {
            feedback.append("Password should be at least 12 characters long.\n");
        }

        boolean hasUpperCase = false;
        boolean hasLowerCase = false;
        boolean hasDigit = false;
        boolean hasSpecialChar = false;
        boolean hasRepetitiveChars = false;
        boolean hasPersonalInfo = false;
        boolean hasDictionaryWord = false;
        boolean hasPattern = false;

        // Check for each character type and repetitions
        for (int i = 0; i < password.length(); i++) {
            char ch = password.charAt(i);
            if (Character.isUpperCase(ch)) hasUpperCase = true;
            if (Character.isLowerCase(ch)) hasLowerCase = true;
            if (Character.isDigit(ch)) hasDigit = true;
            if (isSpecialChar(ch)) hasSpecialChar = true;

            // Check for repetitive characters or patterns
            if (i > 0 && password.charAt(i) == password.charAt(i - 1)) {
                hasRepetitiveChars = true;
            }

            // Check for patterns like "1234", "abcd"
            if (i > 2 && isSequential(password.substring(i - 3, i + 1))) {
                hasPattern = true;
            }
        }

        // Check for common dictionary words or personal information
        if (isCommonWord(password)) {
            hasDictionaryWord = true;
            feedback.append("Password contains common words or phrases. Avoid using them for better security.\n");
        }
        if (password.toLowerCase().contains(username.toLowerCase())) {
            hasPersonalInfo = true;
            feedback.append("Password should not contain your username or any personal information.\n");
        }

        // Add conditions and feedback based on checks
        if (hasUpperCase) criteriaCount++;
        else feedback.append("Password should contain at least one uppercase letter.\n");

        if (hasLowerCase) criteriaCount++;
        else feedback.append("Password should contain at least one lowercase letter.\n");

        if (hasDigit) criteriaCount++;
        else feedback.append("Password should contain at least one digit.\n");

        if (hasSpecialChar) criteriaCount++;
        else feedback.append("Password should contain at least one special character (e.g., @, #, $, etc.).\n");

        if (!hasRepetitiveChars) criteriaCount++;
        else feedback.append("Password should not contain repetitive characters.\n");

        if (!hasPersonalInfo) criteriaCount++;
        else feedback.append("Avoid using personal information in your password (e.g., name, date of birth).\n");

        if (!hasDictionaryWord) criteriaCount++;
        else feedback.append("Avoid using dictionary words in your password.\n");

        if (!hasPattern) criteriaCount++;
        else feedback.append("Avoid using easily patterned sequences like '1234' or 'abcd'.\n");

        // Calculate percentage
        double strengthPercentage = ((double) criteriaCount / totalCriteria) * 100;

        // Final feedback
        if (strengthPercentage == 100) {
            return "Password is strong!";
        } else {
            return "Password strength: " + strengthPercentage + "%\n" + feedback.toString();
        }
    }

    // Method to check if the character is a special character
    private static boolean isSpecialChar(char ch) {
        return "!@#$%^&*()-_=+[]{}|;:'\",.<>?/".indexOf(ch) != -1;
    }

    // A simple method to check for common words (for demo purposes)
    private static boolean isCommonWord(String password) {
        String[] commonWords = {"password", "123456", "letmein", "qwerty", "iloveyou", "admin", "user", "birthday"};
        for (String word : commonWords) {
            if (password.toLowerCase().contains(word)) {
                return true;
            }
        }
        return false;
    }

    // Method to check if the string is a sequential pattern like "1234" or "abcd"
    private static boolean isSequential(String str) {
        // Check for sequential numbers or letters like "1234", "abcd"
        String digits = "0123456789";
        String letters = "abcdefghijklmnopqrstuvwxyz";
        return digits.contains(str) || letters.contains(str);
    }

    // Method to suggest a strong password based on user's input
    public static String suggestStrongPassword(String password, String username) {
        StringBuilder suggestion = new StringBuilder("Suggested strong password: ");
        
        // Ensure length is sufficient
        if (password.length() < 12) {
            password += "1234!"; // Add length and special characters
        }
        
        // Ensure at least one uppercase letter
        if (!password.matches(".*[A-Z].*")) {
            password = "A" + password;
        }
        
        // Ensure at least one lowercase letter
        if (!password.matches(".*[a-z].*")) {
            password = password + "b";
        }

        // Ensure at least one number
        if (!password.matches(".*\\d.*")) {
            password = password + "1";
        }
        
        // Ensure at least one special character
        if (!password.matches(".*[!@#$%^&*()].*")) {
            password = password + "#";
        }

        // Ensure no repetitive characters
        if (password.length() > 1 && password.charAt(password.length() - 1) == password.charAt(password.length() - 2)) {
            password = password.substring(0, password.length() - 1) + "1"; // Modify repetitive character
        }

        // Ensure no personal information is included
        if (password.toLowerCase().contains(username.toLowerCase())) {
            password = password.replaceAll(username, "StrongUser"); // Replace username
        }

        // Avoid dictionary words
        String[] commonWords = {"password", "123456", "letmein", "qwerty", "iloveyou", "admin", "user", "birthday"};
        for (String word : commonWords) {
            if (password.toLowerCase().contains(word)) {
                password = password.replaceAll(word, "Xyz123!"); // Replace common word
            }
        }

        suggestion.append(password);
        return suggestion.toString();
    }

   public static void main(String[] args) {
    Scanner scanner = new Scanner(System.in);
    String username = args[0];
    String password = args[1];

    String strengthResult = checkPasswordStrength(password, username);
    String suggestion = suggestStrongPassword(password, username);

    // Split feedback from strength check
    String[] lines = strengthResult.split("\\n");
    String strength = lines[0];
    StringBuilder issues = new StringBuilder();
    for (int i = 1; i < lines.length; i++) {
        issues.append(lines[i]).append(";");
    }

    // Print output as JSON
    System.out.println("{\"strength\": \"" + strength + "\", \"securityChecks\": \"" + issues.toString().trim() + "\", \"recommendations\": \"" + suggestion + "\"}");
}

}