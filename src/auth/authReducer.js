export const initialAuthState = {
  status: "loading",
  user: null,
};

export function authReducer(state, action) {
  switch (action.type) {
    case "SIGNED_IN":
      return { status: "ready", user: action.user };
    case "SIGNED_OUT":
      return { status: "ready", user: null };
    default:
      return state;
  }
}
