CREATE TABLE public.admin_config (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.admin_config ENABLE ROW LEVEL SECURITY;

-- No public access at all - only service role can read/write
CREATE POLICY "No public access" ON public.admin_config FOR ALL USING (false);