import { supabase } from "../lib/supabase";

export async function fetchStamps() {
  const { data, error } = await supabase
    .from("stamps")
    .select("country_code, visited_at")
    .order("visited_at", { ascending: false })
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
}

export async function addStamp(countryCode) {
  const { error } = await supabase
    .from("stamps")
    .insert({ country_code: countryCode });
  if (error) throw new Error(error.message);
}

export async function removeStamp(countryCode) {
  const { error } = await supabase
    .from("stamps")
    .delete()
    .eq("country_code", countryCode);
  if (error) throw new Error(error.message);
}
