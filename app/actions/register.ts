
"use server";

import { z } from "zod";
import { appendRegistration } from "@/lib/googleSheets";

const registrationSchema = z.object({
    teamName: z.string().min(1, "Team Name is required"),
    member1Name: z.string().min(1, "Member 1 Name is required"),
    member1Email: z.string().email("Invalid email for Member 1"),
    member2Name: z.string().min(1, "Member 2 Name is required"),
    member2Email: z.string().email("Invalid email for Member 2"),
    member3Name: z.string().min(1, "Member 3 Name is required"),
    member3Email: z.string().email("Invalid email for Member 3"),
    collegeName: z.string().min(1, "College Name is required"),
    phoneNumber: z.string().min(10, "Phone number must be at least 10 digits"),
    domainInterest: z.string().min(1, "Domain Interest is required"),
});

export async function submitRegistration(prevState: any, formData: FormData) {
    const rawData = {
        teamName: formData.get("teamName"),
        member1Name: formData.get("member1Name"),
        member1Email: formData.get("member1Email"),
        member2Name: formData.get("member2Name"),
        member2Email: formData.get("member2Email"),
        member3Name: formData.get("member3Name"),
        member3Email: formData.get("member3Email"),
        collegeName: formData.get("collegeName"),
        phoneNumber: formData.get("phoneNumber"),
        domainInterest: formData.get("domainInterest"),
    };

    const validatedFields = registrationSchema.safeParse(rawData);

    if (!validatedFields.success) {
        return {
            success: false,
            message: "Validation failed. Please check your inputs.",
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }

    try {
        const result = await appendRegistration(validatedFields.data);
        if (result.success) {
            return { success: true, message: "Registration successful!" };
        } else {
            console.error("Google Sheets Error:", result.error);
            return { success: false, message: "Failed to save registration. Please try again later." };
        }
    } catch (error) {
        console.error("Server Action Error:", error);
        return { success: false, message: "An unexpected error occurred." };
    }
}
