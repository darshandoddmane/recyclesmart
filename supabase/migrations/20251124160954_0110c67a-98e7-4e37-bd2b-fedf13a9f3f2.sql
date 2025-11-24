-- Create table for recyclability analysis history
CREATE TABLE public.recyclability_analyses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  image_url TEXT NOT NULL,
  analysis_result JSONB NOT NULL,
  recyclable BOOLEAN,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.recyclability_analyses ENABLE ROW LEVEL SECURITY;

-- Create policy allowing anyone to view analyses (public app)
CREATE POLICY "Anyone can view analyses" 
ON public.recyclability_analyses 
FOR SELECT 
USING (true);

-- Create policy allowing anyone to create analyses
CREATE POLICY "Anyone can create analyses" 
ON public.recyclability_analyses 
FOR INSERT 
WITH CHECK (true);

-- Create index for faster queries
CREATE INDEX idx_recyclability_analyses_created_at ON public.recyclability_analyses(created_at DESC);

-- Create storage bucket for uploaded images
INSERT INTO storage.buckets (id, name, public)
VALUES ('recyclability-images', 'recyclability-images', true);

-- Create storage policies for public access
CREATE POLICY "Anyone can upload images"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'recyclability-images');

CREATE POLICY "Anyone can view images"
ON storage.objects
FOR SELECT
USING (bucket_id = 'recyclability-images');