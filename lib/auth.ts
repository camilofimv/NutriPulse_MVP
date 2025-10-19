import { createClient } from "./supabaseClient";
import { useUserStore } from "@/store/userStore";
import { DietaryPreference, UserProfile } from "@/types";
import type { User } from "@supabase/supabase-js";

const supabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

const mapUserToProfile = (
  user: User,
  fallback: Partial<UserProfile> = {}
): UserProfile => ({
  id: user.id,
  email: user.email ?? fallback.email ?? "unknown@nutripulse.dev",
  name:
    (user.user_metadata?.full_name as string | undefined) ??
    fallback.name ??
    "Explorer",
  dietaryPreference:
    ((user.user_metadata?.dietaryPreference ??
      user.user_metadata?.dietary_preference) as DietaryPreference | undefined) ??
    fallback.dietaryPreference ??
    "balanced",
  timezone:
    (user.user_metadata?.timezone as string | undefined) ?? fallback.timezone
});

const setProfileFromUser = (
  user: User | null,
  fallback: Partial<UserProfile> = {}
) => {
  if (!user) {
    return;
  }
  useUserStore.getState().setProfile(mapUserToProfile(user, fallback));
};

export async function signInWithEmail(email: string, password: string) {
  const supabase = createClient();

  try {
    const { error, data } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      throw error;
    }

    const user = data.user ?? (await supabase.auth.getUser()).data.user ?? null;
    if (user) {
      setProfileFromUser(user, { email });
    }

    return { success: true };
  } catch (error) {
    if (supabaseConfigured) {
      throw error;
    }
    // Fallback to mock sign-in for local prototyping.
    console.warn("Supabase sign-in failed, falling back to mock profile.", error);
    const previousProfile = useUserStore.getState().profile;
    const inferredPreference =
      previousProfile && previousProfile.email === email
        ? previousProfile.dietaryPreference
        : "balanced";
    useUserStore.setState({
      profile: {
        id: "mock-user",
        email,
        name: "Mock Explorer",
        dietaryPreference: inferredPreference
      }
    });

    return { success: true, message: "Signed in with mock profile." };
  }
}

export async function signUpWithEmail(
  email: string,
  password: string,
  dietaryPreference: DietaryPreference
) {
  const supabase = createClient();

  try {
    const { error, data } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          dietaryPreference
        }
      }
    });

    if (error) {
      throw error;
    }

    const userFromSignUp = data.user ?? null;
    const userIdentities = userFromSignUp?.identities ?? undefined;

    if (userFromSignUp && userIdentities && userIdentities.length === 0) {
      throw new Error(
        "That email is already registered. Try logging in instead."
      );
    }

    const initialUser =
      data.user ?? (await supabase.auth.getUser()).data.user ?? null;

    if (initialUser) {
      try {
        const updateResult = await supabase.auth.updateUser({
          data: {
            dietaryPreference
          }
        });
        const updatedUser = updateResult.data.user ?? initialUser;
        setProfileFromUser(updatedUser, {
          email,
          dietaryPreference
        });
      } catch (updateError) {
        console.warn("Failed to persist dietary preference metadata.", updateError);
        setProfileFromUser(initialUser, {
          email,
          dietaryPreference
        });
      }
    }

    return {
      success: true,
      message:
        "Account created! Check your inbox for verification if email confirmations are enabled."
    };
  } catch (error) {
    if (supabaseConfigured) {
      throw error;
    }
    console.warn(
      "Supabase sign-up failed, provisioning mock profile for local testing.",
      error
    );
    useUserStore.setState({
      profile: {
        id: "mock-user",
        email,
        name: "Mock Explorer",
        dietaryPreference
      }
    });

    return { success: true, message: "Mock account created locally." };
  }
}

export async function updateDietaryPreference(
  dietaryPreference: DietaryPreference
) {
  const supabase = createClient();
  try {
    const { data, error } = await supabase.auth.updateUser({
      data: { dietaryPreference }
    });
    if (error) {
      throw error;
    }

    const currentProfile = useUserStore.getState().profile ?? undefined;
    setProfileFromUser(data.user ?? null, {
      ...currentProfile,
      dietaryPreference
    });
    return { success: true };
  } catch (error) {
    console.warn(
      "Supabase updateUser failed, keeping dietary preference in local store only.",
      error
    );
    useUserStore.setState((state) =>
      state.profile
        ? {
            profile: {
              ...state.profile,
              dietaryPreference
            }
          }
        : state
    );
    return {
      success: true,
      message: "Updated preference locally; Supabase sync failed."
    };
  }
}

export async function signOut() {
  const supabase = createClient();

  try {
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw error;
    }
  } catch (error) {
    console.warn("Supabase sign-out failed, clearing local store instead.", error);
  } finally {
    useUserStore.setState({ profile: null });
  }
}

export async function hydrateSessionProfile() {
  const supabase = createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error) {
    console.warn("Failed to fetch Supabase user during hydration.", error);
    return { user: null, error };
  }

  const user = data.user ?? null;
  if (user) {
    const currentProfile = useUserStore.getState().profile ?? undefined;
    setProfileFromUser(user, currentProfile ?? {});
  }
  return { user, error: null };
}
