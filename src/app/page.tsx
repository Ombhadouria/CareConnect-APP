import { doctors, specializations } from '@/lib/doctors';
import DoctorList from '@/components/app/DoctorList';

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold font-headline text-primary">Welcome to CareConnect</h1>
        <p className="text-muted-foreground mt-2 text-lg">Your trusted partner in finding healthcare in Indore.</p>
      </div>
      <DoctorList allDoctors={doctors} allSpecializations={specializations} />
    </div>
  );
}
