'use server';

import { suggestDoctorsBasedOnSymptoms } from '@/ai/flows/suggest-doctors-based-on-symptoms';
import { summarizeDoctorVideo } from '@/ai/flows/summarize-doctor-video';
import { getHealthNews as getHealthNewsFlow } from '@/ai/flows/get-health-news';
import { textToSpeech as textToSpeechFlow } from '@/ai/flows/text-to-speech';
import { z } from 'zod';

const symptomSchema = z.string().min(10, "Please describe your symptoms in at least 10 characters.");
const videoSchema = z.string().url("Invalid video URL.");

const doctorProfileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  specialization: z.string({ required_error: 'Please select a specialization.' }),
  subSpecialization: z.string().min(2, 'Sub-specialization must be at least 2 characters.'),
  contact: z.string().regex(/^\d{3}-\d{3}-\d{4}$/, 'Please enter a valid phone number (e.g., 123-456-7890).'),
  imageUrl: z.string().url('Please enter a valid image URL.'),
  imageHint: z.string().min(2, 'Image hint must be at least 2 characters.'),
});

export async function addDoctorProfile(data: unknown) {
  const validation = doctorProfileSchema.safeParse(data);
  if (!validation.success) {
    throw new Error(validation.error.errors.map(e => e.message).join(', '));
  }
  
  // In a real application, you would save this to a database.
  // For this demo, we can't modify the source files directly.
  // The new doctor will not be persisted.
  console.log('New doctor profile submitted:', validation.data);
  return { success: true, doctor: validation.data };
}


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
    const result = await summarizeDoctorVideo({ videoUrl: validation.data });
    return result.summary;
  } catch (error) {
    console.error(error);
    return "Sorry, we couldn't generate a summary for this video. It might be inaccessible or in an unsupported format.";
  }
}

export async function getHealthNews() {
  try {
    const result = await getHealthNewsFlow();
    return result;
  } catch (error) {
    console.error(error);
    throw new Error("Sorry, we couldn't fetch health news at the moment. Please try again later.");
  }
}


export async function textToSpeech(text: string) {
    if (!text) {
        throw new Error('Please provide text to convert to speech.');
    }
    try {
        const result = await textToSpeechFlow(text);
        return result;
    } catch (error) {
        console.error(error);
        throw new Error("Sorry, we couldn't convert the text to speech at the moment. Please try again later.");
    }
}