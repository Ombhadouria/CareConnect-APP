import { doctors } from '@/lib/doctors';
import { notFound } from 'next/navigation';
import BookingForm from '@/components/app/BookingForm';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import withAuth from '@/components/app/withAuth';

function BookAppointmentPage({ params }: { params: { id: string } }) {
  const doctor = doctors.find(d => d.id === params.id);

  if (!doctor) {
    notFound();
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src={doctor.imageUrl} alt={doctor.name} data-ai-hint={doctor.imageHint} />
              <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <CardTitle className="font-headline text-2xl">Book Appointment</CardTitle>
              <CardDescription className="mt-1 text-base">
                with <span className="font-semibold text-primary">{doctor.name}</span> ({doctor.specialization})
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <BookingForm doctor={doctor} />
        </CardContent>
      </Card>
    </div>
  );
}

export function generateStaticParams() {
  return doctors.map(doctor => ({
    id: doctor.id,
  }));
}

export default withAuth(BookAppointmentPage);
