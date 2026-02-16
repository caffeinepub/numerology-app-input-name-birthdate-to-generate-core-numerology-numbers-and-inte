import { useState } from 'react';
import NumerologyForm from './components/NumerologyForm';
import NumerologyReport from './components/NumerologyReport';
import type { NumerologyResult } from './lib/numerology';

function App() {
  const [result, setResult] = useState<NumerologyResult | null>(null);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background image with overlay */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/assets/generated/numerology-bg.dim_1920x1080.png)' }}
      >
        <div className="absolute inset-0 bg-background/95 backdrop-blur-sm" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <header className="border-b border-border/40 bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center gap-3">
              <img 
                src="/assets/generated/numerology-icon.dim_512x512.png" 
                alt="Numerology" 
                className="w-10 h-10 rounded-lg"
              />
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Numerology Reading</h1>
                <p className="text-sm text-muted-foreground">Discover the numbers that shape your life</p>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8 md:py-12">
          <div className="max-w-4xl mx-auto space-y-8">
            <NumerologyForm onResult={setResult} />
            {result && <NumerologyReport result={result} />}
          </div>
        </main>

        <footer className="border-t border-border/40 bg-card/50 backdrop-blur-sm mt-16">
          <div className="container mx-auto px-4 py-6">
            <p className="text-center text-sm text-muted-foreground">
              © {new Date().getFullYear()} · Built with love using{' '}
              <a 
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:underline font-medium"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
