import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Info } from 'lucide-react';
import type { NumerologyResult } from '../lib/numerology';
import { getInterpretation } from '../lib/interpretations';
import ExpandableSection from './ExpandableSection';
import Disclaimer from './Disclaimer';

interface NumerologyReportProps {
  result: NumerologyResult;
}

export default function NumerologyReport({ result }: NumerologyReportProps) {
  const sections = [
    {
      title: 'Life Path Number',
      number: result.lifePath.value,
      description: 'Your life purpose and the path you are meant to walk',
      breakdown: result.lifePath.breakdown,
    },
    {
      title: 'Expression Number',
      number: result.expression.value,
      description: 'Your natural talents and abilities',
      breakdown: result.expression.breakdown,
    },
    {
      title: 'Soul Urge Number',
      number: result.soulUrge.value,
      description: 'Your inner desires and motivations',
      breakdown: result.soulUrge.breakdown,
    },
    {
      title: 'Personality Number',
      number: result.personality.value,
      description: 'How others perceive you',
      breakdown: result.personality.breakdown,
    },
  ];

  return (
    <div className="space-y-6">
      <Alert className="bg-accent/50 border-accent">
        <Info className="h-4 w-4" />
        <AlertDescription>
          Your numerology reading has been generated based on your name and birth date.
          Each number reveals different aspects of your character and life path.
        </AlertDescription>
      </Alert>

      <div className="grid gap-6 md:grid-cols-2">
        {sections.map((section) => (
          <Card key={section.title} className="shadow-md border-border/50">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-xl">{section.title}</CardTitle>
                  <CardDescription className="mt-1">{section.description}</CardDescription>
                </div>
                <div className="flex-shrink-0 ml-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-3xl font-bold text-primary">{section.number}</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="prose prose-sm max-w-none">
                <p className="text-foreground/90 leading-relaxed">
                  {getInterpretation(section.number)}
                </p>
              </div>
              
              <ExpandableSection title="How it's calculated">
                <div className="space-y-2 text-sm">
                  {section.breakdown.map((step, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <span className="text-muted-foreground font-mono min-w-[24px]">
                        {index + 1}.
                      </span>
                      <span className="text-foreground/80">{step}</span>
                    </div>
                  ))}
                </div>
              </ExpandableSection>
            </CardContent>
          </Card>
        ))}
      </div>

      <Disclaimer />
    </div>
  );
}
