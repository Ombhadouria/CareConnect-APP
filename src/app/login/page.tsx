import LoginForm from '@/components/app/LoginForm';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function LoginPage() {
  return (
    <div className="space-y-8 max-w-md mx-auto">
      <div className="text-center">
        <h1 className="text-4xl font-bold font-headline text-primary">Login</h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Access your CareConnect account.
        </p>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline">Welcome Back</CardTitle>
          <CardDescription>
            Enter your credentials to log in.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
      </Card>
    </div>
  );
}
