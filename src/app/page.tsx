import { doctors, specializations } from '@/lib/doctors';
import DoctorList from '@/components/app/DoctorList';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold font-headline text-primary">Find a Doctor</h1>
        <p className="text-muted-foreground mt-2 text-lg">Your trusted partner in finding healthcare in Indore.</p>
        <Button asChild>
          <Link href="/symptom-checker">Not sure? Use our Symptom Checker</Link>
        </Button>
      </div>
      <DoctorList allDoctors={doctors} allSpecializations={specializations} />
    </div>
  );
}
