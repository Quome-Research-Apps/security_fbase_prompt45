"use server";

import { analyzeReview, AnalyzeReviewInput } from "@/ai/flows/review-analyzer";
import { z } from "zod";

const ReviewSchema = z.object({
  reviewText: z.string().min(10, { message: "Review must be at least 10 characters." }),
  serviceType: z.string().min(2, { message: "Please select a service type." }),
});

export type FormState = {
  message: string;
  fields?: Record<string, string>;
  issues?: string[];
  data?: {
    overallSentiment: string;
    areasForImprovement: string;
  }
} | null;

export async function handleAnalyzeReview(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    const rawFormData = {
        reviewText: formData.get("reviewText"),
        serviceType: formData.get("serviceType"),
    };

    const validatedFields = ReviewSchema.safeParse(rawFormData);
    
    if (!validatedFields.success) {
        const {formErrors} = validatedFields.error;
        return {
            message: "Validation failed.",
            fields: formErrors.fieldErrors,
            issues: formErrors.formErrors,
        }
    }

    try {
        const result = await analyzeReview(validatedFields.data as AnalyzeReviewInput);
        return {
            message: "Review analyzed successfully.",
            data: result
        };
    } catch (error) {
        console.error(error);
        return {
            message: "An error occurred during analysis. Please try again."
        }
    }
}
