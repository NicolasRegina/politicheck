import type { APIRoute } from 'astro';
import { authenticateRequest } from '../../../services/auth';
import { createScopedClient } from '../../../services/supabase';
import {
  INTERNATIONAL_SPECIALS,
  getInternationalSpecialBySlug,
} from '../../../data/international_specials';
import {
  getInternationalSpecialsConfig,
  invalidateInternationalSpecialsCache,
} from '../../../services/internationalSpecials';

export const prerender = false;

const JSON_HEADERS = { 'Content-Type': 'application/json' };

function jsonResponse(payload: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(payload), { status, headers: JSON_HEADERS });
}

async function authorizeAdmin(request: Request) {
  const auth = await authenticateRequest(request);
  if (!auth.isAuthenticated || !auth.isAdmin) {
    return {
      error: jsonResponse(
        { success: false, error: 'No autorizado. Se requieren permisos de Administrador o Superadmin.' },
        403
      ),
    };
  }
  const token = request.headers.get('Authorization')?.replace('Bearer ', '');
  const scopedClient = createScopedClient(token);
  if (!scopedClient) {
    return { error: jsonResponse({ success: false, error: 'Cliente Supabase no disponible.' }, 500) };
  }
  return { auth, scopedClient };
}

export const GET: APIRoute = async ({ request }) => {
  const gate = await authorizeAdmin(request);
  if ('error' in gate) return gate.error!;

  try {
    invalidateInternationalSpecialsCache();
    const config = await getInternationalSpecialsConfig();
    return jsonResponse({
      success: true,
      config,
      specials: INTERNATIONAL_SPECIALS.map((s) => ({
        slug: s.slug,
        shortLabel: s.shortLabel,
        country: s.country,
        electionDate: s.electionDate,
        bannerHeadline: s.bannerHeadline,
      })),
    });
  } catch (err: any) {
    console.error('[API Admin International Specials GET]', err);
    return jsonResponse({ success: false, error: err?.message || 'Error interno del servidor' }, 500);
  }
};

export const PATCH: APIRoute = async ({ request }) => {
  const gate = await authorizeAdmin(request);
  if ('error' in gate) return gate.error!;

  try {
    const body = await request.json();
    const rawSlug = body?.active_slug;
    const activeSlug =
      rawSlug === null || rawSlug === '' || rawSlug === undefined
        ? null
        : String(rawSlug).trim();

    if (activeSlug !== null && !getInternationalSpecialBySlug(activeSlug)) {
      return jsonResponse(
        { success: false, error: `Especial internacional desconocido: "${activeSlug}".` },
        400
      );
    }

    if (
      body?.featured_in_header !== undefined &&
      typeof body.featured_in_header !== 'boolean'
    ) {
      return jsonResponse(
        { success: false, error: 'El campo "featured_in_header" debe ser booleano (true o false).' },
        400
      );
    }

    const featuredInHeader = activeSlug !== null && body?.featured_in_header === true;
    const nowIso = new Date().toISOString();
    const updatedBy = gate.auth.user?.email || gate.auth.user?.id || 'admin';

    const { data, error } = await gate.scopedClient
      .from('international_specials_config')
      .upsert(
        {
          id: 'default',
          active_slug: activeSlug,
          featured_in_header: featuredInHeader,
          updated_at: nowIso,
          updated_by: updatedBy,
        },
        { onConflict: 'id' }
      )
      .select('active_slug, featured_in_header, updated_at, updated_by')
      .single();

    if (error) throw error;

    invalidateInternationalSpecialsCache();

    return jsonResponse({
      success: true,
      config: {
        activeSlug: data.active_slug,
        featuredInHeader: Boolean(data.featured_in_header),
        updatedAt: data.updated_at,
        updatedBy: data.updated_by,
        source: 'supabase',
      },
    });
  } catch (err: any) {
    console.error('[API Admin International Specials PATCH]', err);
    return jsonResponse({ success: false, error: err?.message || 'Error interno del servidor' }, 500);
  }
};
