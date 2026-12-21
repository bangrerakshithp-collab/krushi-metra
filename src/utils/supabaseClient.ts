import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { FarmerProfile } from '../types';

let cachedClient: SupabaseClient | null = null;

export const getSupabaseConfig = () => {
  const url = localStorage.getItem('supabase_url') || import.meta.env.VITE_SUPABASE_URL || 'https://qakyvlybiapfnkttdame.supabase.co';
  const key = localStorage.getItem('supabase_key') || import.meta.env.VITE_SUPABASE_ANON_KEY || '';
  return { url, key };
};

export const saveSupabaseConfig = (url: string, key: string) => {
  localStorage.setItem('supabase_url', url.trim());
  localStorage.setItem('supabase_key', key.trim());
  cachedClient = null; // reset cache
};

export const getSupabaseClient = (): SupabaseClient | null => {
  if (cachedClient) return cachedClient;
  const { url, key } = getSupabaseConfig();
  if (!url || !key) {
    return null;
  }
  try {
    cachedClient = createClient(url, key);
    return cachedClient;
  } catch (err) {
    console.error('Failed to initialize Supabase client:', err);
    return null;
  }
};

export interface StoredProfileRecord extends FarmerProfile {
  identifier: string;
  loginMethod: string;
  updatedAt: string;
}

export async function upsertFarmerProfileToSupabase(
  identifier: string,
  loginMethod: string,
  profile: FarmerProfile
): Promise<{ success: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    // Fallback to localStorage if Supabase is not connected
    localStorage.setItem('kisan_supabase_profile', JSON.stringify({ identifier, loginMethod, profile, updatedAt: new Date().toISOString() }));
    return { success: false, error: 'Supabase credentials not configured. Profile saved locally.' };
  }

  try {
    const payload = {
      identifier: identifier || 'default-farmer',
      login_method: loginMethod || 'Mobile',
      district: profile.district,
      taluk: profile.taluk,
      town: profile.town || '',
      village: profile.village || '',
      crop: profile.crop,
      land_size: profile.landSize,
      category: profile.category,
      irrigation: profile.irrigation,
      organic: profile.organic,
      photo_url: profile.photoUrl || '',
      updated_at: new Date().toISOString()
    };

    // Upsert into 'farmer_profiles' table using identifier as unique key
    const { error } = await supabase
      .from('farmer_profiles')
      .upsert(payload, { onConflict: 'identifier' });

    if (error) {
      console.error('Supabase upsert error:', error);
      // Fallback local save
      localStorage.setItem('kisan_supabase_profile', JSON.stringify({ identifier, loginMethod, profile, updatedAt: new Date().toISOString() }));
      return { success: false, error: error.message };
    }

    localStorage.setItem('kisan_supabase_profile', JSON.stringify({ identifier, loginMethod, profile, updatedAt: new Date().toISOString() }));
    return { success: true };
  } catch (err: any) {
    console.error('Supabase sync exception:', err);
    return { success: false, error: err?.message || 'Unknown error during Supabase sync' };
  }
}

export async function fetchFarmerProfileFromSupabase(identifier: string): Promise<FarmerProfile | null> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    const local = localStorage.getItem('kisan_supabase_profile');
    if (local) {
      try {
        const parsed = JSON.parse(local);
        if (parsed?.profile) return parsed.profile;
      } catch (e) {}
    }
    return null;
  }

  try {
    const { data, error } = await supabase
      .from('farmer_profiles')
      .select('*')
      .eq('identifier', identifier)
      .single();

    if (error || !data) {
      return null;
    }

    return {
      district: data.district,
      taluk: data.taluk,
      town: data.town || '',
      village: data.village || '',
      crop: data.crop,
      landSize: Number(data.land_size) || 2.5,
      category: data.category || 'Small/Marginal',
      irrigation: data.irrigation || 'Rainfed',
      organic: Boolean(data.organic),
      photoUrl: data.photo_url || ''
    };
  } catch (err) {
    return null;
  }
}

export async function signInWithGoogleOAuth() {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { error: 'Supabase client not initialized. Please configure Supabase URL & Anon Key.' };
  }
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin
      }
    });
    return { data, error };
  } catch (err: any) {
    return { error: err?.message || 'Google OAuth authentication failed' };
  }
}

