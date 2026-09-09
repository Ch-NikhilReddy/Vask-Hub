// ============================================================
// Data access layer.
//
// Every fetch falls back to the bundled seed content when
// Supabase isn't configured or a table is empty, so the site
// always renders. Swap in real credentials (see .env) and it
// reads live data with no code changes.
// ============================================================
import { supabase, isSupabaseConfigured } from "./supabase";
import { seedServices, seedTeam } from "../data/content";

function normalizeService(row) {
  return {
    slug: row.slug,
    title: row.title,
    tagline: row.tagline,
    description: row.description,
    icon: row.icon || "web",
    deliveryBadge: row.delivery_badge || "Fast delivery",
    features: Array.isArray(row.features) ? row.features : [],
  };
}

/** Fetch active services (with their features) from Supabase, else seed. */
export async function fetchServices() {
  if (!isSupabaseConfigured) return seedServices;

  const { data, error } = await supabase
    .from("services")
    .select("id, slug, title, tagline, description, icon, delivery_badge, order_index")
    .eq("active", true)
    .order("order_index");

  if (error || !data || data.length === 0) return seedServices;

  const rows = await Promise.all(
    data.map(async (s) => {
      const { data: feats, error: fe } = await supabase
        .from("service_features")
        .select("label")
        .eq("service_id", s.id)
        .order("order_index");

      return normalizeService({
        ...s,
        features: !fe && feats && feats.length ? feats.map((f) => f.label) : [],
      });
    })
  );

  return rows;
}

/** Fetch team members from Supabase, else seed. */
export async function fetchTeam() {
  if (!isSupabaseConfigured) return seedTeam;

  const { data, error } = await supabase
    .from("team_members")
    .select("id, name, role, bio, initials, accent, order_index")
    .order("order_index");

  if (error || !data || data.length === 0) return seedTeam;

  return data.map((m) => ({
    name: m.name,
    role: m.role,
    bio: m.bio,
    initials: m.initials || m.name.charAt(0),
    accent: Boolean(m.accent),
  }));
}

/**
 * Save a contact message.
 * Returns { status } — "ok" | "error" | "unconfigured".
 */
export async function submitMessage(payload) {
  if (!isSupabaseConfigured) return { status: "unconfigured" };

  const { error } = await supabase.from("messages").insert([payload]);
  if (error) {
    console.error("submitMessage failed:", error.message);
    return { status: "error" };
  }
  return { status: "ok" };
}