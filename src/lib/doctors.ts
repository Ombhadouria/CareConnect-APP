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
  // Indore
  { id: '1', name: 'Dr. Sandeep Shrivastava', specialization: 'Cardiologist', subSpecialization: 'Interventional Cardiology', contact: '123-456-7890', videoUrl: 'https://example.com/video1', ...getImage('doc1'), city: 'Indore', latitude: 22.7196, longitude: 75.8577 },
  { id: '2', name: 'Dr. R.K. Sodani', specialization: 'Neurologist', subSpecialization: 'Epilepsy Specialist', contact: '123-456-7891', ...getImage('doc2'), city: 'Indore', latitude: 22.720, longitude: 75.860 },
  { id: '3', name: 'Dr. Z.S. Rana', specialization: 'Orthopedic Surgeon', subSpecialization: 'Joint Replacement', contact: '123-456-7892', ...getImage('doc3'), city: 'Indore', latitude: 22.722, longitude: 75.855 },
  { id: '4', name: 'Dr. Abha Jain', specialization: 'Dermatologist', subSpecialization: 'Cosmetic Dermatology', contact: '123-456-7893', videoUrl: 'https://example.com/video2', ...getImage('doc4'), city: 'Indore', latitude: 22.718, longitude: 75.859 },
  { id: '5', name: 'Dr. Sanjay Porwal', specialization: 'Pediatrician', subSpecialization: 'Neonatology', contact: '123-456-7894', ...getImage('doc5'), city: 'Indore', latitude: 22.717, longitude: 75.856 },
  { id: '6', name: 'Dr. Salil Bhargava', specialization: 'General Physician', subSpecialization: 'Internal Medicine', contact: '123-456-7895', ...getImage('doc6'), city: 'Indore', latitude: 22.721, longitude: 75.858 },
  { id: '7', name: 'Dr. Ankur Gahlot', specialization: 'Cardiologist', subSpecialization: 'Echocardiography', contact: '123-456-7880', ...getImage('doc7'), city: 'Indore', latitude: 22.723, longitude: 75.861 },
  { id: '8', name: 'Dr. Priyamvada Singh', specialization: 'Cardiologist', subSpecialization: 'Heart Failure Specialist', contact: '123-456-7881', ...getImage('doc8'), city: 'Indore', latitude: 22.716, longitude: 75.854 },
  { id: '9', name: 'Dr. Alok Mandliya', specialization: 'Neurologist', subSpecialization: 'Stroke Management', contact: '123-456-7882', ...getImage('doc9'), city: 'Indore', latitude: 22.725, longitude: 75.862 },
  { id: '10', name: 'Dr. Jyoti Sureka', specialization: 'Neurologist', subSpecialization: 'Movement Disorders', contact: '123-456-7883', ...getImage('doc10'), city: 'Indore', latitude: 22.715, longitude: 75.853 },
  { id: '11', name: 'Dr. Tanay Padgaonkar', specialization: 'Orthopedic Surgeon', subSpecialization: 'Sports Medicine', contact: '123-456-7884', ...getImage('doc11'), city: 'Indore', latitude: 22.726, longitude: 75.863 },
  { id: '12', name: 'Dr. Ashish Agrawal', specialization: 'Orthopedic Surgeon', subSpecialization: 'Spine Surgery', contact: '123-456-7885', ...getImage('doc12'), city: 'Indore', latitude: 22.714, longitude: 75.852 },
  { id: '13', name: 'Dr. Sunil Kumar', specialization: 'Dermatologist', subSpecialization: 'Pediatric Dermatology', contact: '123-456-7886', ...getImage('doc13'), city: 'Indore', latitude: 22.727, longitude: 75.864 },
  { id: '14', name: 'Dr. Nidhi Gupta', specialization: 'Dermatologist', subSpecialization: 'Dermatosurgery', contact: '123-456-7887', ...getImage('doc14'), city: 'Indore', latitude: 22.713, longitude: 75.851 },
  { id: '15', name: 'Dr. Priyanka Singh', specialization: 'Pediatrician', subSpecialization: 'Pediatric Endocrinology', contact: '123-456-7888', ...getImage('doc15'), city: 'Indore', latitude: 22.728, longitude: 75.865 },
  { id: '16', name: 'Dr. Ravi Dosi', specialization: 'Pediatrician', subSpecialization: 'Pediatric Pulmonology', contact: '123-456-7889', ...getImage('doc16'), city: 'Indore', latitude: 22.712, longitude: 75.850 },
  { id: '17', name: 'Dr. Manish Jain', specialization: 'General Physician', subSpecialization: 'Geriatrics', contact: '123-456-7870', ...getImage('doc17'), city: 'Indore', latitude: 22.729, longitude: 75.866 },
  { id: '18', name: 'Dr. Anita Sharma', specialization: 'General Physician', subSpecialization: 'Preventive Medicine', contact: '123-456-7871', ...getImage('doc18'), city: 'Indore', latitude: 22.711, longitude: 75.849 },
  
  // All India
  { id: '19', name: 'Dr. Rajesh Kumar', specialization: 'General Physician', subSpecialization: 'Family Medicine', contact: '987-654-3210', ...getImage('doc19'), city: 'Delhi', latitude: 28.7041, longitude: 77.1025 },
  { id: '20', name: 'Dr. Priya Sharma', specialization: 'Gynecologist', subSpecialization: 'Obstetrics', contact: '987-654-3211', ...getImage('doc20'), city: 'Mumbai', latitude: 19.0760, longitude: 72.8777 },
  { id: '21', name: 'Dr. Amit Patel', specialization: 'Cardiologist', subSpecialization: 'Pediatric Cardiology', contact: '987-654-3212', ...getImage('doc21'), city: 'Bangalore', latitude: 12.9716, longitude: 77.5946 },
  { id: '22', name: 'Dr. Sneha Reddy', specialization: 'Dermatologist', subSpecialization: 'Aesthetic Dermatology', contact: '987-654-3213', ...getImage('doc22'), city: 'Hyderabad', latitude: 17.3850, longitude: 78.4867 },
  { id: '23', name: 'Dr. Vikram Singh', specialization: 'Orthopedic Surgeon', subSpecialization: 'Trauma Surgery', contact: '987-654-3214', ...getImage('doc23'), city: 'Chennai', latitude: 13.0827, longitude: 80.2707 },
  { id: '24', name: 'Dr. Anjali Bose', specialization: 'Neurologist', subSpecialization: 'Headache Medicine', contact: '987-654-3215', ...getImage('doc24'), city: 'Kolkata', latitude: 22.5726, longitude: 88.3639 },
  { id: '25', name: 'Dr. Rohan Gupta', specialization: 'Pediatrician', subSpecialization: 'General Pediatrics', contact: '987-654-3216', ...getImage('doc25'), city: 'Pune', latitude: 18.5204, longitude: 73.8567 },
  { id: '26', name: 'Dr. Meera Iyer', specialization: 'ENT Specialist', subSpecialization: 'Otology', contact: '987-654-3217', ...getImage('doc26'), city: 'Ahmedabad', latitude: 23.0225, longitude: 72.5714 },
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
