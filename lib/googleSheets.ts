
import { google } from "googleapis";

export async function appendRegistration(data: any) {
    try {
        const auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
                private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
            },
            scopes: [
                "https://www.googleapis.com/auth/spreadsheets",
            ],
        });

        const sheets = google.sheets({ version: "v4", auth });

        const response = await sheets.spreadsheets.values.append({
            spreadsheetId: process.env.GOOGLE_SHEET_ID,
            range: "Sheet1!A1", // Adjust sheet name if necessary
            valueInputOption: "USER_ENTERED",
            requestBody: {
                values: [
                    [
                        data.teamName,
                        data.member1Name,
                        data.member1Email,
                        data.member2Name,
                        data.member2Email,
                        data.member3Name,
                        data.member3Email,
                        data.collegeName,
                        data.phoneNumber,
                        data.domainInterest,
                        new Date().toISOString(), // Timestamp
                    ],
                ],
            },
        });

        return { success: true, data: response.data };
    } catch (error) {
        console.error("Error appending to Google Sheet:", error);
        return { success: false, error };
    }
}
