'use client';

import { useState, useTransition } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { getDoctorSuggestion } from '@/app/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb } from 'lucide-react';

export default function SymptomChecker() {
  const [symptoms, setSymptoms] = useState('');
  const [suggestion, setSuggestion] = useState('');
  const [error, setError] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuggestion('');

    startTransition(async () => {
      try {
        const result = await getDoctorSuggestion(symptoms);
        setSuggestion(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Textarea
        placeholder="e.g., I have a persistent cough and fever for the last 3 days..."
        value={symptoms}
        onChange={(e) => setSymptoms(e.target.value)}
        rows={4}
        disabled={isPending}
      />
      <Button type="submit" disabled={isPending || !symptoms.trim()} className="w-full">
        {isPending ? 'Analyzing...' : 'Get Suggestion'}
      </Button>

      {error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {suggestion && (
        <Alert className="bg-primary/10 border-primary/20">
          <Lightbulb className="h-4 w-4 text-primary" />
          <AlertTitle className="text-primary">AI Suggestion</AlertTitle>
          <AlertDescription>
            <p className="whitespace-pre-wrap">{suggestion}</p>
          </AlertDescription>
        </Alert>
      )}
    </form>
  );
}
