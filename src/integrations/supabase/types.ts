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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      activity_log: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          entity: string | null
          entity_id: string | null
          id: string
          summary: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          entity?: string | null
          entity_id?: string | null
          id?: string
          summary?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          entity?: string | null
          entity_id?: string | null
          id?: string
          summary?: string | null
        }
        Relationships: []
      }
      categories: {
        Row: {
          id: string
          name: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          name: string
          slug: string
        }
        Update: {
          id?: string
          name?: string
          slug?: string
        }
        Relationships: []
      }
      collections: {
        Row: {
          cover_image_url: string | null
          created_at: string
          description: string | null
          id: string
          is_featured: boolean
          is_published: boolean
          name: string
          position: number
          seo_description: string | null
          seo_title: string | null
          slug: string
        }
        ComputedFields: never
        Insert: {
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_featured?: boolean
          is_published?: boolean
          name: string
          position?: number
          seo_description?: string | null
          seo_title?: string | null
          slug: string
        }
        Update: {
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_featured?: boolean
          is_published?: boolean
          name?: string
          position?: number
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
        }
        Relationships: []
      }
      contact_notes: {
        Row: {
          author_id: string | null
          created_at: string
          id: string
          note: string
          submission_id: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          created_at?: string
          id?: string
          note: string
          submission_id: string
        }
        Update: {
          author_id?: string | null
          created_at?: string
          id?: string
          note?: string
          submission_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_notes_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "contact_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_submissions: {
        Row: {
          assigned_to: string | null
          category: string
          created_at: string
          email: string
          id: string
          message: string
          name: string
          order_number: string | null
          status: string
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          category?: string
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          order_number?: string | null
          status?: string
          subject?: string | null
        }
        Update: {
          assigned_to?: string | null
          category?: string
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          order_number?: string | null
          status?: string
          subject?: string | null
        }
        Relationships: []
      }
      customer_addresses: {
        Row: {
          city: string
          country: string
          id: string
          is_default: boolean
          label: string | null
          line1: string
          line2: string | null
          postal: string
          state: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          city: string
          country?: string
          id?: string
          is_default?: boolean
          label?: string | null
          line1: string
          line2?: string | null
          postal: string
          state?: string | null
          user_id: string
        }
        Update: {
          city?: string
          country?: string
          id?: string
          is_default?: boolean
          label?: string | null
          line1?: string
          line2?: string | null
          postal?: string
          state?: string | null
          user_id?: string
        }
        Relationships: []
      }
      discounts: {
        Row: {
          code: string
          created_at: string
          expires_at: string | null
          id: string
          is_active: boolean
          min_order_cents: number | null
          starts_at: string | null
          times_used: number
          type: string
          usage_limit: number | null
          value: number
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          min_order_cents?: number | null
          starts_at?: string | null
          times_used?: number
          type: string
          usage_limit?: number | null
          value?: number
        }
        Update: {
          code?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          min_order_cents?: number | null
          starts_at?: string | null
          times_used?: number
          type?: string
          usage_limit?: number | null
          value?: number
        }
        Relationships: []
      }
      event_guest_sessions: {
        Row: {
          access_version: number
          created_at: string
          event_id: string
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          access_version: number
          created_at?: string
          event_id: string
          token_hash: string
        }
        Update: {
          access_version?: number
          created_at?: string
          event_id?: string
          token_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_guest_sessions_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "private_events"
            referencedColumns: ["id"]
          },
        ]
      }
      event_planning_summaries: {
        Row: {
          ai_block_reason: string
          ai_block_status: number | null
          event_id: string
          generated_at: string | null
          source_fingerprint: string
          summary: string
        }
        ComputedFields: never
        Insert: {
          ai_block_reason?: string
          ai_block_status?: number | null
          event_id: string
          generated_at?: string | null
          source_fingerprint?: string
          summary?: string
        }
        Update: {
          ai_block_reason?: string
          ai_block_status?: number | null
          event_id?: string
          generated_at?: string | null
          source_fingerprint?: string
          summary?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_planning_summaries_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: true
            referencedRelation: "private_events"
            referencedColumns: ["id"]
          },
        ]
      }
      event_rsvps: {
        Row: {
          consent: boolean
          dietary_requirements: string
          event_id: string
          guest_name: string
          id: string
          notes: string
          party_size: number
          response: string
          session_hash: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          consent: boolean
          dietary_requirements?: string
          event_id: string
          guest_name: string
          id?: string
          notes?: string
          party_size?: number
          response: string
          session_hash: string
          updated_at?: string
        }
        Update: {
          consent?: boolean
          dietary_requirements?: string
          event_id?: string
          guest_name?: string
          id?: string
          notes?: string
          party_size?: number
          response?: string
          session_hash?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_rsvps_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "private_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_rsvps_session_hash_fkey"
            columns: ["session_hash"]
            isOneToOne: false
            referencedRelation: "event_guest_sessions"
            referencedColumns: ["token_hash"]
          },
        ]
      }
      inventory_adjustments: {
        Row: {
          created_at: string
          created_by: string | null
          delta: number
          id: string
          note: string | null
          reason: string | null
          variant_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          delta: number
          id?: string
          note?: string | null
          reason?: string | null
          variant_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          delta?: number
          id?: string
          note?: string | null
          reason?: string | null
          variant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_adjustments_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      media_assets: {
        Row: {
          alt: string | null
          created_at: string
          created_by: string | null
          file_size: number | null
          folder: string | null
          height: number | null
          id: string
          name: string
          url: string
          width: number | null
        }
        ComputedFields: never
        Insert: {
          alt?: string | null
          created_at?: string
          created_by?: string | null
          file_size?: number | null
          folder?: string | null
          height?: number | null
          id?: string
          name: string
          url: string
          width?: number | null
        }
        Update: {
          alt?: string | null
          created_at?: string
          created_by?: string | null
          file_size?: number | null
          folder?: string | null
          height?: number | null
          id?: string
          name?: string
          url?: string
          width?: number | null
        }
        Relationships: []
      }
      navigation_items: {
        Row: {
          href: string
          id: string
          is_visible: boolean
          label: string
          location: string
          position: number
        }
        ComputedFields: never
        Insert: {
          href: string
          id?: string
          is_visible?: boolean
          label: string
          location: string
          position?: number
        }
        Update: {
          href?: string
          id?: string
          is_visible?: boolean
          label?: string
          location?: string
          position?: number
        }
        Relationships: []
      }
      newsletter_subscribers: {
        Row: {
          consented_at: string
          email: string
          id: string
          unsubscribed_at: string | null
        }
        ComputedFields: never
        Insert: {
          consented_at?: string
          email: string
          id?: string
          unsubscribed_at?: string | null
        }
        Update: {
          consented_at?: string
          email?: string
          id?: string
          unsubscribed_at?: string | null
        }
        Relationships: []
      }
      order_items: {
        Row: {
          id: string
          name: string
          order_id: string
          product_id: string | null
          quantity: number
          unit_price_cents: number
          variant_id: string | null
          variant_name: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          name: string
          order_id: string
          product_id?: string | null
          quantity?: number
          unit_price_cents: number
          variant_id?: string | null
          variant_name?: string | null
        }
        Update: {
          id?: string
          name?: string
          order_id?: string
          product_id?: string | null
          quantity?: number
          unit_price_cents?: number
          variant_id?: string | null
          variant_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          carrier: string | null
          created_at: string
          discount_cents: number
          email: string
          fulfillment_status: string
          id: string
          internal_notes: string | null
          order_number: string
          payment_status: string
          printify_order_id: string | null
          printify_status: string | null
          shipping_address: Json | null
          shipping_cents: number
          subtotal_cents: number
          tax_cents: number
          total_cents: number
          tracking_number: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          carrier?: string | null
          created_at?: string
          discount_cents?: number
          email: string
          fulfillment_status?: string
          id?: string
          internal_notes?: string | null
          order_number: string
          payment_status?: string
          printify_order_id?: string | null
          printify_status?: string | null
          shipping_address?: Json | null
          shipping_cents?: number
          subtotal_cents?: number
          tax_cents?: number
          total_cents?: number
          tracking_number?: string | null
          user_id?: string | null
        }
        Update: {
          carrier?: string | null
          created_at?: string
          discount_cents?: number
          email?: string
          fulfillment_status?: string
          id?: string
          internal_notes?: string | null
          order_number?: string
          payment_status?: string
          printify_order_id?: string | null
          printify_status?: string | null
          shipping_address?: Json | null
          shipping_cents?: number
          subtotal_cents?: number
          tax_cents?: number
          total_cents?: number
          tracking_number?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      page_sections: {
        Row: {
          content: NonNullable<Json>
          id: string
          is_visible: boolean
          page_id: string
          position: number
          type: string
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          id?: string
          is_visible?: boolean
          page_id: string
          position?: number
          type: string
        }
        Update: {
          content?: NonNullable<Json>
          id?: string
          is_visible?: boolean
          page_id?: string
          position?: number
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "page_sections_page_id_fkey"
            columns: ["page_id"]
            isOneToOne: false
            referencedRelation: "pages"
            referencedColumns: ["id"]
          },
        ]
      }
      pages: {
        Row: {
          id: string
          seo_description: string | null
          seo_title: string | null
          slug: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          seo_description?: string | null
          seo_title?: string | null
          slug: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          id?: string
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      private_events: {
        Row: {
          access_version: number
          address: string
          code_hash: string
          contact_email: string
          created_at: string
          description: string
          details: NonNullable<Json>
          ends_at: string
          hero: NonNullable<Json>
          id: string
          is_locked: boolean
          is_published: boolean
          location_name: string
          starts_at: string
          subtitle: string
          timezone: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_version?: number
          address?: string
          code_hash: string
          contact_email?: string
          created_at?: string
          description?: string
          details?: NonNullable<Json>
          ends_at: string
          hero?: NonNullable<Json>
          id?: string
          is_locked?: boolean
          is_published?: boolean
          location_name?: string
          starts_at: string
          subtitle?: string
          timezone?: string
          title?: string
          updated_at?: string
        }
        Update: {
          access_version?: number
          address?: string
          code_hash?: string
          contact_email?: string
          created_at?: string
          description?: string
          details?: NonNullable<Json>
          ends_at?: string
          hero?: NonNullable<Json>
          id?: string
          is_locked?: boolean
          is_published?: boolean
          location_name?: string
          starts_at?: string
          subtitle?: string
          timezone?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      product_images: {
        Row: {
          alt: string | null
          id: string
          position: number
          product_id: string
          url: string
        }
        ComputedFields: never
        Insert: {
          alt?: string | null
          id?: string
          position?: number
          product_id: string
          url: string
        }
        Update: {
          alt?: string | null
          id?: string
          position?: number
          product_id?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_images_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_variants: {
        Row: {
          id: string
          name: string
          options: NonNullable<Json>
          position: number
          price_cents: number | null
          printify_variant_id: number | null
          product_id: string
          sku: string | null
          stock: number
        }
        ComputedFields: never
        Insert: {
          id?: string
          name: string
          options?: NonNullable<Json>
          position?: number
          price_cents?: number | null
          printify_variant_id?: number | null
          product_id: string
          sku?: string | null
          stock?: number
        }
        Update: {
          id?: string
          name?: string
          options?: NonNullable<Json>
          position?: number
          price_cents?: number | null
          printify_variant_id?: number | null
          product_id?: string
          sku?: string | null
          stock?: number
        }
        Relationships: [
          {
            foreignKeyName: "product_variants_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          category_id: string | null
          collection_id: string | null
          compare_at_price_cents: number | null
          created_at: string
          description: string | null
          fulfillment_source: string
          id: string
          is_featured: boolean
          is_new: boolean
          is_published: boolean
          name: string
          price_cents: number
          printify_product_id: string | null
          seo_description: string | null
          seo_title: string | null
          sku: string | null
          slug: string
          tags: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          collection_id?: string | null
          compare_at_price_cents?: number | null
          created_at?: string
          description?: string | null
          fulfillment_source?: string
          id?: string
          is_featured?: boolean
          is_new?: boolean
          is_published?: boolean
          name: string
          price_cents?: number
          printify_product_id?: string | null
          seo_description?: string | null
          seo_title?: string | null
          sku?: string | null
          slug: string
          tags?: string[]
          updated_at?: string
        }
        Update: {
          category_id?: string | null
          collection_id?: string | null
          compare_at_price_cents?: number | null
          created_at?: string
          description?: string | null
          fulfillment_source?: string
          id?: string
          is_featured?: boolean
          is_new?: boolean
          is_published?: boolean
          name?: string
          price_cents?: number
          printify_product_id?: string | null
          seo_description?: string | null
          seo_title?: string | null
          sku?: string | null
          slug?: string
          tags?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_collection_id_fkey"
            columns: ["collection_id"]
            isOneToOne: false
            referencedRelation: "collections"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id: string
          phone?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          phone?: string | null
        }
        Relationships: []
      }
      receipts: {
        Row: {
          amount_tendered_cents: number | null
          change_cents: number | null
          created_at: string
          created_by: string | null
          customer_email: string | null
          customer_name: string | null
          customer_phone: string | null
          discount_cents: number
          discount_label: string | null
          id: string
          internal_notes: string | null
          items: NonNullable<Json>
          notes: string | null
          order_id: string | null
          payment_method: string
          receipt_number: string
          shipping_cents: number
          subtotal_cents: number
          tax_cents: number
          tax_rate: number
          tip_cents: number
          total_cents: number
        }
        ComputedFields: never
        Insert: {
          amount_tendered_cents?: number | null
          change_cents?: number | null
          created_at?: string
          created_by?: string | null
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          discount_cents?: number
          discount_label?: string | null
          id?: string
          internal_notes?: string | null
          items?: NonNullable<Json>
          notes?: string | null
          order_id?: string | null
          payment_method?: string
          receipt_number?: string
          shipping_cents?: number
          subtotal_cents?: number
          tax_cents?: number
          tax_rate?: number
          tip_cents?: number
          total_cents?: number
        }
        Update: {
          amount_tendered_cents?: number | null
          change_cents?: number | null
          created_at?: string
          created_by?: string | null
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          discount_cents?: number
          discount_label?: string | null
          id?: string
          internal_notes?: string | null
          items?: NonNullable<Json>
          notes?: string | null
          order_id?: string | null
          payment_method?: string
          receipt_number?: string
          shipping_cents?: number
          subtotal_cents?: number
          tax_cents?: number
          tax_rate?: number
          tip_cents?: number
          total_cents?: number
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          key: string
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      staff_invitations: {
        Row: {
          created_at: string
          email: string
          id: string
          invited_by: string | null
          role: Database["public"]["Enums"]["app_role"]
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          invited_by?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          status?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          invited_by?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          status?: string
        }
        Relationships: []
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
          role: Database["public"]["Enums"]["app_role"]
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
      guest_rsvp: {
        Args: { payload?: Json; session_hash: string }
        Returns: {
          consent: boolean
          dietary_requirements: string
          event_id: string
          guest_name: string
          id: string
          notes: string
          party_size: number
          response: string
          session_hash: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "event_rsvps"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_staff: { Args: { _user_id?: string }; Returns: boolean }
      read_guest_event: {
        Args: { session_hash: string }
        Returns: {
          access_version: number
          address: string
          code_hash: string
          contact_email: string
          created_at: string
          description: string
          details: NonNullable<Json>
          ends_at: string
          hero: NonNullable<Json>
          id: string
          is_locked: boolean
          is_published: boolean
          location_name: string
          starts_at: string
          subtitle: string
          timezone: string
          title: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "private_events"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      redeem_event_invite: {
        Args: { invite_hash: string; session_hash: string }
        Returns: string
      }
    }
    Enums: {
      app_role:
        | "owner"
        | "administrator"
        | "editor"
        | "store_manager"
        | "support"
        | "viewer"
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
      app_role: [
        "owner",
        "administrator",
        "editor",
        "store_manager",
        "support",
        "viewer",
      ],
    },
  },
} as const
