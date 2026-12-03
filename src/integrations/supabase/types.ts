export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.3"
  }
  public: {
    Tables: {
      activity_logs: {
        Row: {
          action: string
          created_at: string
          details: Json | null
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          details?: Json | null
          id?: string
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string
          details?: Json | null
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      bucket_list: {
        Row: {
          added_at: string
          course_id: number
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          added_at?: string
          course_id: number
          id?: string
          user_id: string
        }
        Update: {
          added_at?: string
          course_id?: number
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bucket_list_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      complimentary_accounts: {
        Row: {
          created_at: string
          created_by: string | null
          email: string
          id: string
          notes: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          email: string
          id?: string
          notes?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          email?: string
          id?: string
          notes?: string | null
        }
        Relationships: []
      }
      course_holes: {
        Row: {
          created_at: string
          handicap: number | null
          hole_number: number
          id: string
          par: number
          tee_id: string
          updated_at: string
          yards: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          handicap?: number | null
          hole_number: number
          id?: string
          par: number
          tee_id: string
          updated_at?: string
          yards?: number | null
        }
        Update: {
          created_at?: string
          handicap?: number | null
          hole_number?: number
          id?: string
          par?: number
          tee_id?: string
          updated_at?: string
          yards?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "course_holes_tee_id_fkey"
            columns: ["tee_id"]
            isOneToOne: false
            referencedRelation: "course_tees"
            referencedColumns: ["id"]
          },
        ]
      }
      course_import_candidates: {
        Row: {
          api_course_id: string
          created_at: string
          label: string | null
          processed_at: string | null
          reason: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          api_course_id: string
          created_at?: string
          label?: string | null
          processed_at?: string | null
          reason?: string | null
          status?: string
        }
        Update: {
          api_course_id?: string
          created_at?: string
          label?: string | null
          processed_at?: string | null
          reason?: string | null
          status?: string
        }
        Relationships: []
      }
      course_import_points: {
        Row: {
          created_at: string
          id: number
          lat: number
          lng: number
          results_found: number | null
          searched_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          lat: number
          lng: number
          results_found?: number | null
          searched_at?: string | null
        }
        Update: {
          created_at?: string
          id?: number
          lat?: number
          lng?: number
          results_found?: number | null
          searched_at?: string | null
        }
        Relationships: []
      }
      course_import_state: {
        Row: {
          id: number
          lock_until: string | null
          paused_reason: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          lock_until?: string | null
          paused_reason?: string | null
          updated_at?: string
        }
        Update: {
          id?: number
          lock_until?: string | null
          paused_reason?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      course_import_terms: {
        Row: {
          id: number
          region: string
          results_found: number | null
          searched_at: string | null
          sort_order: number
          term: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          region: string
          results_found?: number | null
          searched_at?: string | null
          sort_order: number
          term: string
        }
        Update: {
          id?: number
          region?: string
          results_found?: number | null
          searched_at?: string | null
          sort_order?: number
          term?: string
        }
        Relationships: []
      }
      course_import_usage: {
        Row: {
          day: string
          requests: number
        }
        ComputedFields: never
        Insert: {
          day: string
          requests?: number
        }
        Update: {
          day?: string
          requests?: number
        }
        Relationships: []
      }
      course_tees: {
        Row: {
          color: string | null
          course_id: number
          created_at: string
          gender: string | null
          id: string
          name: string
          par: number | null
          rating: number | null
          slope: number | null
          tee_id: string
          updated_at: string
          yards: number | null
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          course_id: number
          created_at?: string
          gender?: string | null
          id?: string
          name: string
          par?: number | null
          rating?: number | null
          slope?: number | null
          tee_id: string
          updated_at?: string
          yards?: number | null
        }
        Update: {
          color?: string | null
          course_id?: number
          created_at?: string
          gender?: string | null
          id?: string
          name?: string
          par?: number | null
          rating?: number | null
          slope?: number | null
          tee_id?: string
          updated_at?: string
          yards?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "course_tees_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          api_course_id: string | null
          city: string | null
          coords_source: string | null
          country: string | null
          country_code: string | null
          created_at: string
          id: number
          latitude: number | null
          longitude: number | null
          name: string
          state: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          api_course_id?: string | null
          city?: string | null
          coords_source?: string | null
          country?: string | null
          country_code?: string | null
          created_at?: string
          id?: number
          latitude?: number | null
          longitude?: number | null
          name: string
          state?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          api_course_id?: string | null
          city?: string | null
          coords_source?: string | null
          country?: string | null
          country_code?: string | null
          created_at?: string
          id?: number
          latitude?: number | null
          longitude?: number | null
          name?: string
          state?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      customer_subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          created_at: string
          current_period_end: string | null
          customer_id: string
          id: string
          status: string
          subscription_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean | null
          created_at?: string
          current_period_end?: string | null
          customer_id: string
          id?: string
          status?: string
          subscription_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean | null
          created_at?: string
          current_period_end?: string | null
          customer_id?: string
          id?: string
          status?: string
          subscription_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          first_name: string | null
          handicap: number | null
          id: string
          last_login: string | null
          last_name: string | null
          updated_at: string | null
          username: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          first_name?: string | null
          handicap?: number | null
          id: string
          last_login?: string | null
          last_name?: string | null
          updated_at?: string | null
          username?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          first_name?: string | null
          handicap?: number | null
          id?: string
          last_login?: string | null
          last_name?: string | null
          updated_at?: string | null
          username?: string | null
        }
        Relationships: []
      }
      rounds: {
        Row: {
          course_id: number
          created_at: string
          date: string
          gross_score: number
          handicap_at_posting: number | null
          hole_scores: Json | null
          holes_played: number | null
          id: number
          net_score: number | null
          stableford_gross: number | null
          stableford_net: number | null
          tee_id: string | null
          tee_name: string | null
          to_par_gross: number | null
          to_par_net: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          course_id: number
          created_at?: string
          date?: string
          gross_score: number
          handicap_at_posting?: number | null
          hole_scores?: Json | null
          holes_played?: number | null
          id?: number
          net_score?: number | null
          stableford_gross?: number | null
          stableford_net?: number | null
          tee_id?: string | null
          tee_name?: string | null
          to_par_gross?: number | null
          to_par_net?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          course_id?: number
          created_at?: string
          date?: string
          gross_score?: number
          handicap_at_posting?: number | null
          hole_scores?: Json | null
          holes_played?: number | null
          id?: number
          net_score?: number | null
          stableford_gross?: number | null
          stableford_net?: number | null
          tee_id?: string | null
          tee_name?: string | null
          to_par_gross?: number | null
          to_par_net?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rounds_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      acquire_course_import_lock: {
        Args: { _seconds: number }
        Returns: boolean
      }
      add_course_import_usage: { Args: { _n: number }; Returns: number }
      get_course_leaderboard_rounds: {
        Args: { _course_id: number }
        Returns: {
          date: string
          gross_score: number
          handicap_at_posting: number
          hole_scores: Json
          holes_played: number
          id: number
          net_score: number
          stableford_gross: number
          stableford_net: number
          tee_name: string
          to_par_gross: number
          to_par_net: number
          user_id: string
        }[]
      }
      get_public_courses: {
        Args: Record<PropertyKey, never>
        Returns: {
          average_score: number
          city: string
          id: number
          latitude: number
          longitude: number
          name: string
          par: number
          rounds_count: number
          state: string
          tee_count: number
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_complimentary_email: {
        Args: { check_email: string }
        Returns: boolean
      }
      log_user_activity: {
        Args: { p_action: string; p_details?: Json; p_user_id: string }
        Returns: string
      }
      recalculate_all_handicaps: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      recalculate_all_stableford_scores: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
