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
  { id: '1', name: 'Dr. Sandeep Shrivastava', specialization: 'Cardiologist', subSpecialization: 'Interventional Cardiology', contact: '123-456-7890', videoUrl: 'https://example.com/video1', ...getImage('doc1') },
  { id: '2', name: 'Dr. R.K. Sodani', specialization: 'Neurologist', subSpecialization: 'Epilepsy Specialist', contact: '123-456-7891', ...getImage('doc2') },
  { id: '3', name: 'Dr. Z.S. Rana', specialization: 'Orthopedic Surgeon', subSpecialization: 'Joint Replacement', contact: '123-456-7892', ...getImage('doc3') },
  { id: '4', name: 'Dr. Abha Jain', specialization: 'Dermatologist', subSpecialization: 'Cosmetic Dermatology', contact: '123-456-7893', videoUrl: 'https://example.com/video2', ...getImage('doc4') },
  { id: '5', name: 'Dr. Sanjay Porwal', specialization: 'Pediatrician', subSpecialization: 'Neonatology', contact: '123-456-7894', ...getImage('doc5') },
  { id: '6', name: 'Dr. Salil Bhargava', specialization: 'General Physician', subSpecialization: 'Internal Medicine', contact: '123-456-7895', ...getImage('doc6') },
  { id: '7', name: 'Dr. Ankur Gahlot', specialization: 'Cardiologist', subSpecialization: 'Echocardiography', contact: '123-456-7880', ...getImage('doc7') },
  { id: '8', name: 'Dr. Priyamvada Singh', specialization: 'Cardiologist', subSpecialization: 'Heart Failure Specialist', contact: '123-456-7881', ...getImage('doc8') },
  { id: '9', name: 'Dr. Alok Mandliya', specialization: 'Neurologist', subSpecialization: 'Stroke Management', contact: '123-456-7882', ...getImage('doc9') },
  { id: '10', name: 'Dr. Jyoti Sureka', specialization: 'Neurologist', subSpecialization: 'Movement Disorders', contact: '123-456-7883', ...getImage('doc10') },
  { id: '11', name: 'Dr. Tanay Padgaonkar', specialization: 'Orthopedic Surgeon', subSpecialization: 'Sports Medicine', contact: '123-456-7884', ...getImage('doc11') },
  { id: '12', name: 'Dr. Ashish Agrawal', specialization: 'Orthopedic Surgeon', subSpecialization: 'Spine Surgery', contact: '123-456-7885', ...getImage('doc12') },
  { id: '13', name: 'Dr. Sunil Kumar', specialization: 'Dermatologist', subSpecialization: 'Pediatric Dermatology', contact: '123-456-7886', ...getImage('doc13') },
  { id: '14', name: 'Dr. Nidhi Gupta', specialization: 'Dermatologist', subSpecialization: 'Dermatosurgery', contact: '123-456-7887', ...getImage('doc14') },
  { id: '15', name: 'Dr. Priyanka Singh', specialization: 'Pediatrician', subSpecialization: 'Pediatric Endocrinology', contact: '123-456-7888', ...getImage('doc15') },
  { id: '16', name: 'Dr. Ravi Dosi', specialization: 'Pediatrician', subSpecialization: 'Pediatric Pulmonology', contact: '123-456-7889', ...getImage('doc16') },
  { id: '17', name: 'Dr. Manish Jain', specialization: 'General Physician', subSpecialization: 'Geriatrics', contact: '123-456-7870', ...getImage('doc17') },
  { id: '18', name: 'Dr. Anita Sharma', specialization: 'General Physician', subSpecialization: 'Preventive Medicine', contact: '123-456-7871', ...getImage('doc18') },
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
