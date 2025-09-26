'use client';

import { useState, useTransition, useEffect } from 'react';
import { getHealthNews } from '@/app/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Newspaper } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '../ui/button';

interface NewsArticle {
  title: string;
  summary: string;
  url: string;
}

export default function HealthFeed() {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [error, setError] = useState('');
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    startTransition(async () => {
      try {
        const result = await getHealthNews();
        if (result && result.articles) {
          setNews(result.articles);
        } else {
          setNews([]);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
      }
    });
  }, []);

  if (isPending) {
    return (
      <div className="flex items-center justify-center p-8 text-muted-foreground">
        <Loader2 className="h-6 w-6 animate-spin mr-3" />
        <span>Loading Health Feed...</span>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-4">
       {news.length > 0 ? (
        <Accordion type="single" collapsible className="w-full">
            {news.map((article, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger>
                    <div className='flex items-center gap-2 text-left'>
                        <Newspaper className="h-4 w-4 text-primary flex-shrink-0"/>
                        <span className='font-semibold'>{article.title}</span>
                    </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 text-muted-foreground">
                   <p>{article.summary}</p>
                   <Button variant="link" asChild className="p-0 h-auto">
                        <a href={article.url} target="_blank" rel="noopener noreferrer">Read more</a>
                   </Button>
                </AccordionContent>
            </AccordionItem>
            ))}
        </Accordion>
      ) : (
        <Alert>
            <AlertTitle>No News Available</AlertTitle>
            <AlertDescription>
                We could not fetch any health news at the moment. Please try again later.
            </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
