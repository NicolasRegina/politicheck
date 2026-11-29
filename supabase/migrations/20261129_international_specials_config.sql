-- ADR-0010: International Specials Governance Config
-- Singleton configuration table controlling which International Special is active
-- and whether it is highlighted in the main Header navigation.

CREATE TABLE IF NOT EXISTS public.international_specials_config (
  id text PRIMARY KEY DEFAULT 'default' CHECK (id = 'default'),
  active_slug text NULL,
  featured_in_header boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by text NULL
);

INSERT INTO public.international_specials_config (id, active_slug, featured_in_header)
VALUES ('default', 'elecciones-espana-2026', true)
ON CONFLICT (id) DO NOTHING;

ALTER TABLE public.international_specials_config ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public Read International Specials Config"
  ON public.international_specials_config
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Admin Insert International Specials Config"
  ON public.international_specials_config
  FOR INSERT
  TO authenticated
  WITH CHECK (get_my_role() = ANY (ARRAY['superadmin'::text, 'admin'::text]));

CREATE POLICY "Admin Update International Specials Config"
  ON public.international_specials_config
  FOR UPDATE
  TO authenticated
  USING (get_my_role() = ANY (ARRAY['superadmin'::text, 'admin'::text]))
  WITH CHECK (get_my_role() = ANY (ARRAY['superadmin'::text, 'admin'::text]));

CREATE OR REPLACE FUNCTION public.prevent_international_specials_config_delete()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  RAISE EXCEPTION 'Deleting the singleton international_specials_config row is not permitted';
END;
$$;

CREATE TRIGGER trg_prevent_international_specials_config_delete
  BEFORE DELETE ON public.international_specials_config
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_international_specials_config_delete();
