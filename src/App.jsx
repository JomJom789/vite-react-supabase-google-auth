//* -------------------------------------------------------------------------- */
//*                                    Hooks                                   */
//* -------------------------------------------------------------------------- */
import { useEffect, useState } from "react";

//* -------------------------------------------------------------------------- */
//*                                     CSS                                    */
//* -------------------------------------------------------------------------- */
import "./App.css";

//* -------------------------------------------------------------------------- */
//*                                  Supabase                                  */
//* -------------------------------------------------------------------------- */
import { supabase } from "../supabaseClient";
// import { Auth } from "@supabase/auth-ui-react";
// import { ThemeSupa } from "@supabase/auth-ui-shared";

//* -------------------------------------------------------------------------- */
//*                                     App                                    */
//* -------------------------------------------------------------------------- */
function App() {

  /* -------------------------------------------------------------------------- */
  /*                                    Data                                    */
  /* -------------------------------------------------------------------------- */
  const [session, setSession] = useState(null);

  /* -------------------------------------------------------------------------- */
  /*                           Use Effect: Get Session                          */
  /* -------------------------------------------------------------------------- */
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  console.log(session?.user?.email);

  /* -------------------------------------------------------------------------- */
  /*                                  Sign Out                                  */
  /* -------------------------------------------------------------------------- */
  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
  };

  /* -------------------------------------------------------------------------- */
  /*                                   Sign Up                                  */
  /* -------------------------------------------------------------------------- */
  const signUp = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
    });
  };

  /* -------------------------------------------------------------------------- */
  /*                                Render Button                               */
  /* -------------------------------------------------------------------------- */
  if (!session) {
    return (
      <>
        {/* <Auth supabaseClient={supabase} appearance={{ theme: ThemeSupa }} />; */}
        <button onClick={signUp}>Sign in with Google</button>
      </>
    );
  } else {
    return (
      <div>
        <h2>Welcome, {session?.user?.email}</h2>
        <button onClick={signOut}>Sign out</button>
      </div>
    );
  }
}

export default App;
