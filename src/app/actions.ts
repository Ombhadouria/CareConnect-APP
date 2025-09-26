'use server';

import { suggestDoctorsBasedOnSymptoms } from '@/ai/flows/suggest-doctors-based-on-symptoms';
import { summarizeDoctorVideo } from '@/ai/flows/summarize-doctor-video';
import { z } from 'zod';

const symptomSchema = z.string().min(10, "Please describe your symptoms in at least 10 characters.");
const videoSchema = z.string().url("Invalid video URL.");

export async function getDoctorSuggestion(symptoms: string) {
  const validation = symptomSchema.safeParse(symptoms);
  if (!validation.success) {
    throw new Error(validation.error.errors[0].message);
  }
  try {
    const result = await suggestDoctorsBasedOnSymptoms({ symptomsDescription: validation.data });
    return result.suggestedDoctors;
  } catch (error) {
    console.error(error);
    return "Sorry, we couldn't process your request at the moment. Please try again later.";
  }
}

export async function getVideoSummary(videoUrl: string) {
    const validation = videoSchema.safeParse(videoUrl);
    if (!validation.success) {
      throw new Error(validation.error.errors[0].message);
    }
  try {
    // NOTE: The underlying AI model may not be able to access all URLs.
    // Using a placeholder response for demonstration.
    if (process.env.NODE_ENV === 'development') {
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate delay
      return "This is a sample summary. The doctor in the video discusses modern techniques in their field, emphasizing patient comfort and successful outcomes. They appear knowledgeable and compassionate.";
    }
    const result = await summarizeDoctorVideo({ videoUrl: validation.data });
    return result.summary;
  } catch (error) {
    console.error(error);
    return "Sorry, we couldn't generate a summary for this video. It might be inaccessible or in an unsupported format.";
  }
}
