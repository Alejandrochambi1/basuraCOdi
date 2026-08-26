import { Service } from '@angular/core';

import { SupabaseClient } from '@supabase/supabase-js';

import { environments } from '../../../../environments/environment';

@Service()
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor() {
    this.supabase = new SupabaseClient(
      environments.SUPABASE_API_URL,
      environments.SUPABASE_API_KEY,
    );
  }

  get client(): SupabaseClient {
    return this.supabase;
  }
}
