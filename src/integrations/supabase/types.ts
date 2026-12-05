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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      ipl_room_picks: {
        Row: {
          captain: boolean
          franchise_code: string
          id: number
          overseas: boolean
          pick_number: number
          picked_at: string
          player_id: string
          player_name: string
          player_slot: number
          role: string
          room_id: string
        }
        ComputedFields: never
        Insert: {
          captain?: boolean
          franchise_code: string
          id?: number
          overseas?: boolean
          pick_number: number
          picked_at?: string
          player_id: string
          player_name: string
          player_slot: number
          role: string
          room_id: string
        }
        Update: {
          captain?: boolean
          franchise_code?: string
          id?: number
          overseas?: boolean
          pick_number?: number
          picked_at?: string
          player_id?: string
          player_name?: string
          player_slot?: number
          role?: string
          room_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ipl_room_picks_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "ipl2015_squad_players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ipl_room_picks_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "ipl_rooms"
            referencedColumns: ["id"]
          },
        ]
      }
      ipl_room_players: {
        Row: {
          id: string
          joined_at: string
          name: string
          room_id: string
          slot: number
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          joined_at?: string
          name: string
          room_id: string
          slot: number
          token_hash: string
        }
        Update: {
          id?: string
          joined_at?: string
          name?: string
          room_id?: string
          slot?: number
          token_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "ipl_room_players_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "ipl_rooms"
            referencedColumns: ["id"]
          },
        ]
      }
      ipl_rooms: {
        Row: {
          code: string
          created_at: string
          id: string
          max_players: number
          spin_count: number
          spun_franchise: string | null
          status: string
          turn: number
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: string
          max_players: number
          spin_count?: number
          spun_franchise?: string | null
          status?: string
          turn?: number
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          max_players?: number
          spin_count?: number
          spun_franchise?: string | null
          status?: string
          turn?: number
        }
        Relationships: []
      }
      ipl2015_squad_players: {
        Row: {
          captain: boolean
          franchise_code: string
          id: string
          name: string
          overseas: boolean
          role: string
        }
        ComputedFields: never
        Insert: {
          captain?: boolean
          franchise_code: string
          id: string
          name: string
          overseas?: boolean
          role: string
        }
        Update: {
          captain?: boolean
          franchise_code?: string
          id?: string
          name?: string
          overseas?: boolean
          role?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      create_ipl_room: {
        Args: { p_max_players: number; p_name: string; p_token_hash: string }
        Returns: {
          player_slot: number
          room_code: string
        }[]
      }
      get_ipl_room: {
        Args: { p_code: string; p_token_hash: string }
        Returns: Json
      }
      join_ipl_room: {
        Args: { p_code: string; p_name: string; p_token_hash: string }
        Returns: {
          player_slot: number
          room_code: string
        }[]
      }
      pick_ipl_room_player: {
        Args: { p_code: string; p_player_id: string; p_token_hash: string }
        Returns: undefined
      }
      spin_ipl_room: {
        Args: { p_code: string; p_token_hash: string }
        Returns: string
      }
      start_ipl_room: {
        Args: { p_code: string; p_token_hash: string }
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
