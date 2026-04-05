
-- Drop permissive write policies on phones table
DROP POLICY IF EXISTS "Anyone can insert phones" ON public.phones;
DROP POLICY IF EXISTS "Anyone can update phones" ON public.phones;
DROP POLICY IF EXISTS "Anyone can delete phones" ON public.phones;

-- Drop permissive write policies on storage.objects
DROP POLICY IF EXISTS "Allow upload phone images" ON storage.objects;
DROP POLICY IF EXISTS "Allow delete phone images" ON storage.objects;
