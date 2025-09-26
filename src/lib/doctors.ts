import { type Doctor } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => {
  const image = PlaceHolderImages.find(img => img.id === id);
  if (!image) {
    throw new Error(`Image with id ${id} not found.`);
  }
  return { imageUrl: image.imageUrl, imageHint: image.imageHint };
};

export const doctors: Doctor[] = [
  { id: '1', name: 'Dr. Sandeep Shrivastava', specialization: 'Cardiologist', contact: '123-456-7890', videoUrl: 'https://example.com/video1', ...getImage('doc1') },
  { id: '2', name: 'Dr. R.K. Sodani', specialization: 'Neurologist', contact: '123-456-7891', ...getImage('doc2') },
  { id: '3', name: 'Dr. Z.S. Rana', specialization: 'Orthopedic Surgeon', contact: '123-456-7892', ...getImage('doc3') },
  { id: '4', name: 'Dr. Abha Jain', specialization: 'Dermatologist', contact: '123-456-7893', videoUrl: 'https://example.com/video2', ...getImage('doc4') },
  { id: '5', name: 'Dr. Sanjay Porwal', specialization: 'Pediatrician', contact: '123-456-7894', ...getImage('doc5') },
  { id: '6', name: 'Dr. Salil Bhargava', specialization: 'General Physician', contact: '123-456-7895', ...getImage('doc6') },
];

export const specializations = [...new Set(doctors.map(d => d.specialization))];

export const timeSlots = [
  '09:00 AM - 09:30 AM', '09:30 AM - 10:00 AM', 
  '10:00 AM - 10:30 AM', '10:30 AM - 11:00 AM', 
  '11:00 AM - 11:30 AM', '11:30 AM - 12:00 PM',
  '02:00 PM - 02:30 PM', '02:30 PM - 03:00 PM', 
  '03:00 PM - 03:30 PM', '03:30 PM - 04:00 PM', 
  '04:00 PM - 04:30 PM', '04:30 PM - 05:00 PM',
];
