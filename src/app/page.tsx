import SymptomChecker from '@/components/app/SymptomChecker';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold font-headline text-primary">Welcome to IndoreCare</h1>
        <p className="text-muted-foreground mt-2 text-lg">Your trusted partner in finding healthcare in Indore.</p>
      </div>

      <Card className="max-w-2xl mx-auto shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline">Symptom Checker</CardTitle>
          <CardDescription>
            Not sure which specialist to consult? Describe your symptoms, and our AI will suggest the right type of doctor for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SymptomChecker />
        </CardContent>
      </Card>
    </div>
  );
}
