import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

export default function Disclaimer() {
  return (
    <Alert className="bg-muted/50 border-muted-foreground/20">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>Disclaimer</AlertTitle>
      <AlertDescription className="text-sm text-muted-foreground">
        Numerology readings are provided for entertainment and personal insight purposes only. 
        They should not be considered as professional advice, guidance, or predictions. 
        Always consult qualified professionals for important life decisions.
      </AlertDescription>
    </Alert>
  );
}
