import { CheckCircle2, XCircle, Recycle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface AnalysisResultProps {
  analysis: string;
  recyclable: boolean;
  imageUrl: string;
}

const AnalysisResult = ({ analysis, recyclable, imageUrl }: AnalysisResultProps) => {
  return (
    <Card className="p-6 shadow-soft animate-in fade-in-50 slide-in-from-bottom-4">
      <div className="flex items-start gap-4 mb-4">
        <div className={`p-3 rounded-full ${recyclable ? 'bg-primary/10' : 'bg-destructive/10'}`}>
          {recyclable ? (
            <CheckCircle2 className="w-8 h-8 text-primary" />
          ) : (
            <XCircle className="w-8 h-8 text-destructive" />
          )}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h2 className="text-2xl font-bold">
              {recyclable ? 'Recyclable! ♻️' : 'Not Recyclable'}
            </h2>
            <Badge variant={recyclable ? 'default' : 'destructive'}>
              {recyclable ? 'Eco-Friendly' : 'Special Disposal'}
            </Badge>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <img 
          src={imageUrl} 
          alt="Analyzed item" 
          className="w-full max-w-md mx-auto rounded-lg shadow-soft"
        />
      </div>

      <div className="bg-muted/50 rounded-lg p-4">
        <div className="space-y-3 text-sm leading-relaxed">
          {analysis.split('\n').map((line, index) => {
            // Remove markdown asterisks and format the text
            const cleanLine = line
              .replace(/\*\*/g, '')
              .replace(/\*/g, '')
              .trim();
            
            if (!cleanLine) return null;
            
            // Check if it's a numbered section
            const isNumberedSection = /^\d+\./.test(cleanLine);
            
            return (
              <p 
                key={index} 
                className={`${isNumberedSection ? 'font-semibold text-foreground mt-2' : 'text-muted-foreground ml-4'}`}
              >
                {cleanLine}
              </p>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
        <Recycle className="w-4 h-4" />
        <span>Remember: When in doubt, check your local recycling guidelines</span>
      </div>
    </Card>
  );
};

export default AnalysisResult;