-- ----------------------------------------
-- 1. ADD VIDEO FIELDS TO PRODUCTS TABLE
-- ----------------------------------------
ALTER TABLE public.products
ADD COLUMN IF NOT EXISTS video_url TEXT,
ADD COLUMN IF NOT EXISTS video_caption TEXT;

-- ----------------------------------------
-- 2. CREATE STORAGE BUCKET FOR PRODUCT VIDEOS
-- ----------------------------------------
INSERT INTO storage.buckets (id, name, public)
VALUES ('product-videos', 'product-videos', true)
ON CONFLICT (id) DO NOTHING;

-- ----------------------------------------
-- 3. STORAGE POLICIES
-- ----------------------------------------

-- Anyone can view product videos
CREATE POLICY "Anyone can view product videos"
ON storage.objects FOR SELECT
USING (bucket_id = 'product-videos');

-- Authenticated users can upload
CREATE POLICY "Authenticated users can upload product videos"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'product-videos'
  AND auth.role() = 'authenticated'
);

-- Users can update their own video files
CREATE POLICY "Users can update their own product videos"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'product-videos'
  AND owner = auth.uid()
);

-- Users can delete their own video files
CREATE POLICY "Users can delete their own product videos"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'product-videos'
  AND owner = auth.uid()
);