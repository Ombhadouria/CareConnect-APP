import { doctors, specializations } from '@/lib/doctors';
import DoctorList from '@/components/app/DoctorList';

export default function DoctorsPage() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold font-headline text-primary">Find a Doctor</h1>
        <p className="text-muted-foreground mt-2 text-lg">Browse our list of specialists in Indore.</p>
      </div>
      <DoctorList allDoctors={doctors} allSpecializations={specializations} />
    </div>
  );
}
