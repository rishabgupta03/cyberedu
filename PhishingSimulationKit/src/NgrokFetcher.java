import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class NgrokFetcher {
    public static String fetchNgrokURL() {
        try {
            URL url = new URL("http://127.0.0.1:4040/api/tunnels");
            HttpURLConnection conn = (HttpURLConnection) url.openConnection();
            conn.setRequestMethod("GET");

            BufferedReader in = new BufferedReader(new InputStreamReader(conn.getInputStream()));
            StringBuilder response = new StringBuilder();
            String inputLine;
            while ((inputLine = in.readLine()) != null) {
                response.append(inputLine);
            }
            in.close();

            Pattern pattern = Pattern.compile("\"public_url\":\"(https:[^\"]+)\"");
            Matcher matcher = pattern.matcher(response.toString());

            if (matcher.find()) {
                return matcher.group(1);
            } else {
                System.out.println("❌ No public ngrok URL found. Is ngrok running?");
                return null;
            }
        } catch (Exception e) {
            System.out.println("❌ Error fetching ngrok URL: " + e.getMessage());
            return null;
        }
    }
}
