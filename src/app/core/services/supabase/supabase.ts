import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class SupabaseService {
  private platformId = inject(PLATFORM_ID);
  private supabase: SupabaseClient;

  constructor() {
    if (!environment.supabaseUrl) {
      throw new Error('Erro de configuração: supabaseUrl não foi definido no environment.');
    }
    if (!environment.supabaseKey) {
      throw new Error('Erro de configuração: supabaseKey não foi definido no environment.');
    }

    const isBrowser = isPlatformBrowser(this.platformId);
    this.supabase = createClient(environment.supabaseUrl, environment.supabaseKey, {
      auth: {
        persistSession: isBrowser,
        autoRefreshToken: isBrowser,
        detectSessionInUrl: isBrowser,
      },
    });
  }

  get client(): SupabaseClient {
    return this.supabase;
  }
}