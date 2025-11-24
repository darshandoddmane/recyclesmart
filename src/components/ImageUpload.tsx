import { useState, useRef } from 'react';
import { Upload, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface ImageUploadProps {
  onAnalysisComplete: (result: { analysis: string; recyclable: boolean; imageUrl: string }) => void;
}

const ImageUpload = ({ onAnalysisComplete }: ImageUploadProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    // Show preview
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);

    setIsUploading(true);

    try {
      // Upload to Supabase Storage
      const fileName = `${Date.now()}-${file.name}`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('recyclability-images')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('recyclability-images')
        .getPublicUrl(fileName);

      toast.success('Image uploaded successfully');
      
      // Analyze the image
      setIsAnalyzing(true);
      const { data: analysisData, error: analysisError } = await supabase.functions.invoke(
        'analyze-recyclability',
        { body: { imageUrl: publicUrl } }
      );

      if (analysisError) throw analysisError;

      onAnalysisComplete(analysisData);
      toast.success('Analysis complete!');

    } catch (error) {
      console.error('Error:', error);
      toast.error(error.message || 'Failed to process image');
    } finally {
      setIsUploading(false);
      setIsAnalyzing(false);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <Card className="p-8 border-2 border-dashed border-primary/30 hover:border-primary/50 transition-all hover:shadow-glow">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
      
      <div className="flex flex-col items-center justify-center gap-4">
        {preview ? (
          <div className="w-full max-w-md">
            <img 
              src={preview} 
              alt="Preview" 
              className="w-full h-auto rounded-lg shadow-soft"
            />
          </div>
        ) : (
          <div className="w-24 h-24 rounded-full bg-gradient-primary flex items-center justify-center">
            <Upload className="w-12 h-12 text-primary-foreground" />
          </div>
        )}

        <div className="text-center">
          <h3 className="text-xl font-semibold mb-2">
            {isAnalyzing ? 'Analyzing Image...' : preview ? 'Upload Another Image' : 'Upload an Image'}
          </h3>
          <p className="text-muted-foreground">
            {isAnalyzing 
              ? 'Our AI is examining the recyclability...' 
              : 'Take a photo or select from your device'}
          </p>
        </div>

        <Button
          onClick={handleClick}
          disabled={isUploading || isAnalyzing}
          size="lg"
          className="bg-gradient-primary hover:shadow-glow transition-all"
        >
          {isUploading || isAnalyzing ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              {isAnalyzing ? 'Analyzing...' : 'Uploading...'}
            </>
          ) : (
            <>
              <Upload className="mr-2 h-5 w-5" />
              Select Image
            </>
          )}
        </Button>
      </div>
    </Card>
  );
};

export default ImageUpload;