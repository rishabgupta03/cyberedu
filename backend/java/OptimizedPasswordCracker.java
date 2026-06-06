
import java.io.*;
import java.util.*;

public class OptimizedPasswordCracker {
    private static final String PASSWORD_FILE = "passwords.txt";
    private static final String NUMBERS = "0123456789";
    private static final String LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
    private static final String UPPER_LOWERCASE = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    private static final String ALPHANUMERIC = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    private static final String FULL_SET = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";

    public static void main(String[] args) {
        if (args.length < 2) {
            System.out.println("\u26A0\uFE0F Error: Method and password required as arguments.");
            return;
        }

        String method = args[0];
        String password = args[1];

        if (password.length() < 6) {
            System.out.println("\u26A0\uFE0F Password is too short! Easily crackable in milliseconds.");
            saveToPasswordFile(password);
            suggestStrongPassword();
            return;
        }

        if (isStrongPassword(password)) {
            System.out.println("\u2705 Strong Password! Meets all recommended security standards.");
            System.out.println("Your password is safe.");
            return;
        }

        String charset = determineCharacterSet(password);
        long estimatedTime = estimateCrackTime(password.length(), charset.length());

        if (estimatedTime < 60000) {
            System.out.println("\u274C Weak Password! Estimated crack time: " + estimatedTime + " ms.");
            System.out.println("Cracking password...");
            crackPassword(password, charset);
        } else {
            System.out.println("\u2705 Strong Password! Estimated crack time: " + estimatedTime / 1000 + " seconds.");
            System.out.println("Your password is safe.");
        }
    }

    private static boolean isStrongPassword(String password) {
        return password.length() >= 12 &&
               password.matches(".*[a-z].*") &&
               password.matches(".*[A-Z].*") &&
               password.matches(".*[0-9].*") &&
               password.matches(".*[!@#$%^&*()_+].*") &&
               !containsCommonWord(password) &&
               !hasPersonalPattern(password);
    }

    private static boolean containsCommonWord(String password) {
        String[] common = {"password", "123456", "qwerty", "admin", "letmein", "welcome", "abc123"};
        String lower = password.toLowerCase();
        for (String word : common) {
            if (lower.contains(word)) return true;
        }
        return false;
    }

    private static boolean hasPersonalPattern(String password) {
        return password.toLowerCase().matches(".*(name|birth|user|email|phone).*");
    }

    private static String determineCharacterSet(String password) {
        if (password.matches("[0-9]+")) return NUMBERS;
        if (password.matches("[a-z]+")) return LOWERCASE;
        if (password.matches("[a-zA-Z]+")) return UPPER_LOWERCASE;
        if (password.matches("[a-zA-Z0-9]+")) return ALPHANUMERIC;
        return FULL_SET;
    }

    private static long estimateCrackTime(int length, int charsetSize) {
        double guessesPerSecond = 1000000;
        return (long) Math.pow(charsetSize, length) / (long) guessesPerSecond;
    }

    private static void crackPassword(String password, String charset) {
        for (int length = 1; length <= password.length(); length++) {
            if (generateAndCheckPasswords("", password, length, charset)) {
                System.out.println("\u2705 Password Cracked: " + password);
                saveToPasswordFile(password);
                suggestStrongPassword();
                return;
            }
        }
    }

    private static boolean generateAndCheckPasswords(String prefix, String targetPassword, int maxLength, String charset) {
        if (prefix.length() == maxLength) {
            return prefix.equals(targetPassword);
        }
        for (int i = 0; i < charset.length(); i++) {
            if (generateAndCheckPasswords(prefix + charset.charAt(i), targetPassword, maxLength, charset)) {
                return true;
            }
        }
        return false;
    }

    private static void saveToPasswordFile(String password) {
        try (BufferedWriter writer = new BufferedWriter(new FileWriter(PASSWORD_FILE, true))) {
            writer.write(password);
            writer.newLine();
        } catch (IOException e) {
            System.out.println("\u26A0\uFE0F Error saving password to file: " + e.getMessage());
        }
        System.out.println("\uD83D\uDD10 Cracked password saved to " + PASSWORD_FILE);
    }

    private static void suggestStrongPassword() {
        String strongPassword = UUID.randomUUID().toString().replace("-", "").substring(0, 12);
        System.out.println("\uD83D\uDCA1 Suggested Strong Password: " + strongPassword);
    }
}
