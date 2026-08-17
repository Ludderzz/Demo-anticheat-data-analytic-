import { createClient } from '@supabase/supabase-js';
import { DemoTelemetrySession } from './demoProvider';

export class ProdProvider {
  private supabase;

  constructor() {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
    
    // Initialize Supabase client for client-side components
    this.supabase = createClient(supabaseUrl, supabaseKey);
  }

  // Fetch live telemetry sessions from Supabase production tables
  public async getSessions(): Promise<DemoTelemetrySession[]> {
    const { data, error } = await this.supabase
      .from('telemetry_sessions')
      .select('*')
      .order('timestamp', { ascending: false });

    if (error) {
      console.error('Failed to fetch sessions from Supabase:', error.message);
      return [];
    }

    return (data || []).map((row: any) => ({
      sessionId: row.session_id,
      playerId: row.player_id,
      username: row.username,
      status: row.status || 'normal',
      clickIntervals: row.click_intervals || [],
      reachDistances: row.reach_distances || [],
      rotationDeltas: row.rotation_deltas || [],
      reactionTimes: row.reaction_times || [],
      onGroundTicks: row.on_ground_ticks || [],
      timestamp: row.timestamp
    }));
  }

  // Fetch a specific session by ID or Username from Supabase
  public async getSessionById(idOrUsername: string): Promise<DemoTelemetrySession | null> {
    const { data, error } = await this.supabase
      .from('telemetry_sessions')
      .select('*')
      .or(`session_id.eq.${idOrUsername},username.eq.${idOrUsername}`)
      .limit(1);

    if (error || !data || data.length === 0) {
      console.error(`Failed to fetch session ${idOrUsername}:`, error?.message);
      return null;
    }

    const row = data[0];
    return {
      sessionId: row.session_id,
      playerId: row.player_id,
      username: row.username,
      status: row.status || 'normal',
      clickIntervals: row.click_intervals || [],
      reachDistances: row.reach_distances || [],
      rotationDeltas: row.rotation_deltas || [],
      reactionTimes: row.reaction_times || [],
      onGroundTicks: row.on_ground_ticks || [],
      timestamp: row.timestamp
    };
  }
}