
-- Create phones table
CREATE TABLE public.phones (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  price INTEGER NOT NULL,
  condition TEXT NOT NULL DEFAULT 'New' CHECK (condition IN ('New', 'Used')),
  description TEXT DEFAULT '',
  image TEXT DEFAULT '',
  is_sold BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.phones ENABLE ROW LEVEL SECURITY;

-- Public read access (storefront)
CREATE POLICY "Anyone can view phones"
  ON public.phones FOR SELECT
  USING (true);

-- Public write access (admin not auth-protected yet)
CREATE POLICY "Anyone can insert phones"
  ON public.phones FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update phones"
  ON public.phones FOR UPDATE
  USING (true);

CREATE POLICY "Anyone can delete phones"
  ON public.phones FOR DELETE
  USING (true);

-- Auto-update timestamp trigger
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_phones_updated_at
  BEFORE UPDATE ON public.phones
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();
