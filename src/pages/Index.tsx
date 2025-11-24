import { useState } from 'react';
import { Leaf } from 'lucide-react';
import ImageUpload from '@/components/ImageUpload';
import AnalysisResult from '@/components/AnalysisResult';
import VoiceAssistant from '@/components/VoiceAssistant';

interface AnalysisData {
  analysis: string;
  recyclable: boolean;
  imageUrl: string;
}

const Index = () => {
  const [analysisResult, setAnalysisResult] = useState<AnalysisData | null>(null);

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow">
              <Leaf className="w-7 h-7 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                RecycleVision AI
              </h1>
              <p className="text-sm text-muted-foreground">
                Smart recyclability detection powered by AI
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Hero Section */}
          <section className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              Is it <span className="text-primary">Recyclable</span>?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Upload a photo of any item and our AI will instantly tell you if it's recyclable,
              how to dispose of it properly, and its environmental impact.
            </p>
          </section>

          {/* Image Upload Section */}
          <section>
            <ImageUpload onAnalysisComplete={setAnalysisResult} />
          </section>

          {/* Analysis Result */}
          {analysisResult && (
            <section className="animate-in fade-in-50 slide-in-from-bottom-8">
              <AnalysisResult {...analysisResult} />
            </section>
          )}

          {/* Voice Assistant */}
          <section className="pt-8 border-t border-border">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold mb-2">Need Help?</h3>
              <p className="text-muted-foreground">
                Ask our voice assistant about recycling and sustainability
              </p>
            </div>
            <VoiceAssistant />
          </section>

          {/* Info Cards */}
          <section className="grid md:grid-cols-3 gap-6 pt-8">
            <div className="bg-card rounded-lg p-6 shadow-soft border border-border">
              <div className="text-4xl mb-2">🌍</div>
              <h3 className="font-semibold mb-2">Protect Our Planet</h3>
              <p className="text-sm text-muted-foreground">
                Every recycled item reduces waste and conserves natural resources
              </p>
            </div>
            
            <div className="bg-card rounded-lg p-6 shadow-soft border border-border">
              <div className="text-4xl mb-2">♻️</div>
              <h3 className="font-semibold mb-2">AI-Powered Analysis</h3>
              <p className="text-sm text-muted-foreground">
                Advanced vision AI identifies materials and provides accurate recycling info
              </p>
            </div>
            
            <div className="bg-card rounded-lg p-6 shadow-soft border border-border">
              <div className="text-4xl mb-2">💚</div>
              <h3 className="font-semibold mb-2">Make a Difference</h3>
              <p className="text-sm text-muted-foreground">
                Small actions add up to create significant environmental impact
              </p>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2024 RecycleVision AI. Powered by Lovable Cloud & Lovable AI.</p>
          <p className="text-sm mt-2">Helping build a sustainable future, one item at a time. 🌱</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;