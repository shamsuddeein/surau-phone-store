INSERT INTO storage.buckets (id, name, public)
VALUES ('phone-images', 'phone-images', true);

CREATE POLICY "Public read access for phone images"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'phone-images');

CREATE POLICY "Allow upload phone images"
ON storage.objects FOR INSERT
TO public
WITH CHECK (bucket_id = 'phone-images');

CREATE POLICY "Allow delete phone images"
ON storage.objects FOR DELETE
TO public
USING (bucket_id = 'phone-images');