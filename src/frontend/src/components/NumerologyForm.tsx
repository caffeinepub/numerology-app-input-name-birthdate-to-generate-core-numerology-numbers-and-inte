import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { calculateNumerology, type NumerologyResult } from '../lib/numerology';
import { Sparkles } from 'lucide-react';

interface NumerologyFormProps {
  onResult: (result: NumerologyResult) => void;
}

export default function NumerologyForm({ onResult }: NumerologyFormProps) {
  const [fullName, setFullName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [errors, setErrors] = useState<{ name?: string; date?: string }>({});
  const [isGenerating, setIsGenerating] = useState(false);

  const validateInputs = (): boolean => {
    const newErrors: { name?: string; date?: string } = {};

    if (!fullName.trim()) {
      newErrors.name = 'Please enter your full name';
    } else if (fullName.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!birthDate) {
      newErrors.date = 'Please enter your birth date';
    } else {
      const date = new Date(birthDate);
      const today = new Date();
      if (isNaN(date.getTime())) {
        newErrors.date = 'Please enter a valid date';
      } else if (date > today) {
        newErrors.date = 'Birth date cannot be in the future';
      } else if (date.getFullYear() < 1900) {
        newErrors.date = 'Please enter a date after 1900';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateInputs()) {
      return;
    }

    setIsGenerating(true);
    
    // Simulate a brief calculation delay for better UX
    setTimeout(() => {
      const result = calculateNumerology(fullName.trim(), birthDate);
      onResult(result);
      setIsGenerating(false);
    }, 300);
  };

  return (
    <Card className="shadow-lg border-border/50">
      <CardHeader>
        <CardTitle className="text-2xl">Your Numerology Reading</CardTitle>
        <CardDescription>
          Enter your full name and birth date to discover your core numbers
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input
              id="fullName"
              type="text"
              placeholder="e.g., John Michael Smith"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errors.name) setErrors({ ...errors, name: undefined });
              }}
              className={errors.name ? 'border-destructive' : ''}
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="birthDate">Date of Birth</Label>
            <Input
              id="birthDate"
              type="date"
              value={birthDate}
              onChange={(e) => {
                setBirthDate(e.target.value);
                if (errors.date) setErrors({ ...errors, date: undefined });
              }}
              className={errors.date ? 'border-destructive' : ''}
            />
            {errors.date && (
              <p className="text-sm text-destructive">{errors.date}</p>
            )}
          </div>

          <Button 
            type="submit" 
            className="w-full" 
            size="lg"
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>Generating Reading...</>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Generate Reading
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
