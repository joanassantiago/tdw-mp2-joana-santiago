import { useEffect, useReducer } from "react";
import { supabase } from "../lib/supabase";
import { AuthContext } from "./AuthContext";
import { authReducer, initialAuthState } from "./authReducer";

export default function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialAuthState);

  useEffect(() => {
    function handleSession(session) {
      if (session) dispatch({ type: "SIGNED_IN", user: session.user });
      else dispatch({ type: "SIGNED_OUT" });
    }

    supabase.auth.getSession().then(({ data }) => handleSession(data.session));

    const { data } = supabase.auth.onAuthStateChange((_event, session) =>
      handleSession(session),
    );

    return () => data.subscription.unsubscribe();
  }, []);

  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
}
