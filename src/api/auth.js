import { supabase } from "../lib/supabase";

export async function signIn({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw new Error(translateError(error.message));
  return data;
}

export async function signUp({ email, password }) {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw new Error(translateError(error.message));
  return data;
}

export async function fetchSession() {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw new Error(error.message);
  return data.session?.user ?? null;
}

export function onSessionChange(callback) {
  const { data } = supabase.auth.onAuthStateChange((_event, session) =>
    callback(session?.user ?? null),
  );
  return () => data.subscription.unsubscribe();
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
}

function translateError(message) {
  if (message.includes("Invalid login credentials")) {
    return "Email ou palavra-passe errados.";
  }
  if (message.includes("already registered")) {
    return "Já existe uma conta com este email.";
  }
  if (message.includes("at least 6 characters")) {
    return "A palavra-passe tem de ter pelo menos 6 caracteres.";
  }
  return message;
}
