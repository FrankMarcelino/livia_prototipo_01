/**
 * Database Types - LIVIA MVP
 *
 * IMPORTANTE: Estes tipos foram criados manualmente baseados no schema.
 * Idealmente, gere tipos reais após rodar migração:
 * npx supabase gen types typescript --project-id YOUR_PROJECT_ID > types/database.ts
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

// ============================================================================
// ENUMS
// ============================================================================

export type AccessUserRole = 'super_admin' | 'user';
export type ContactStatus = 'open' | 'with_ai' | 'paused' | 'closed';
export type ConversationStatus = 'open' | 'paused' | 'closed';
export type MessageSenderType = 'customer' | 'attendant' | 'ai' | 'system';
export type FeedbackType = 'like' | 'dislike';
export type SynapseStatus = 'draft' | 'indexing' | 'publishing' | 'error';

// ============================================================================
// TABLE TYPES
// ============================================================================

export interface Tenant {
  id: string;
  name: string;
  neurocore_id: string | null;
  is_active: boolean;
  cnpj: string;
  phone: string | null;
  plan: string | null;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string; // FK → auth.users
  tenant_id: string;
  full_name: string;
  email: string;
  whatsapp_number: string | null;
  role: AccessUserRole;
  avatar_url: string | null;
  is_active: boolean;
  last_sign_in_at: string | null;
  modules: string[] | null;
  created_at: string;
  updated_at: string;
}

export interface Contact {
  id: string;
  tenant_id: string;
  name: string;
  phone: string;
  phone_secondary: string | null;
  email: string | null;
  country: string | null;
  city: string | null;
  status: ContactStatus;
  last_interaction_at: string | null;
  customer_data_extracted: Json | null;
  tags: string[] | null;
  external_contact_id: string | null; // WhatsApp ID
  created_at: string;
  updated_at: string;
}

export interface Conversation {
  id: string;
  contact_id: string;
  tenant_id: string;
  external_id: string | null;
  status: ConversationStatus;
  ia_active: boolean;
  ia_paused_by_user_id: string | null;
  ia_paused_at: string | null;
  ia_pause_reason: string | null;
  last_message_at: string | null;
  overall_feedback_type: FeedbackType | null;
  overall_feedback_text: string | null;
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: string;
  conversation_id: string;
  sender_type: MessageSenderType;
  sender_user_id: string | null; // Se attendant
  sender_agent_id: string | null; // Se ai
  content: string;
  timestamp: string;
  feedback_type: FeedbackType | null;
  feedback_text: string | null;
  external_message_id: string | null; // WhatsApp ID
  created_at: string;
}

export interface QuickReplyTemplate {
  id: string;
  tenant_id: string;
  title: string;
  content: string;
  usage_count: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Synapse {
  id: string;
  base_conhecimento_id: string;
  tenant_id: string;
  title: string;
  content: string; // Campo adicionado pela migração
  description: string | null;
  image_url: string | null;
  status: SynapseStatus;
  is_enabled: boolean; // Campo adicionado pela migração
  created_at: string;
  updated_at: string;
}

// ============================================================================
// DATABASE INTERFACE
// ============================================================================

export interface Database {
  public: {
    Tables: {
      tenants: {
        Row: Tenant;
        Insert: Omit<Tenant, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Tenant, 'id' | 'created_at' | 'updated_at'>>;
      };
      users: {
        Row: User;
        Insert: Omit<User, 'created_at' | 'updated_at'>;
        Update: Partial<Omit<User, 'id' | 'created_at' | 'updated_at'>>;
      };
      contacts: {
        Row: Contact;
        Insert: Omit<Contact, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Contact, 'id' | 'created_at' | 'updated_at'>>;
      };
      conversations: {
        Row: Conversation;
        Insert: Omit<Conversation, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Conversation, 'id' | 'created_at' | 'updated_at'>>;
      };
      messages: {
        Row: Message;
        Insert: Omit<Message, 'id' | 'created_at'>;
        Update: Partial<Omit<Message, 'id' | 'created_at'>>;
      };
      quick_reply_templates: {
        Row: QuickReplyTemplate;
        Insert: Omit<QuickReplyTemplate, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<QuickReplyTemplate, 'id' | 'created_at' | 'updated_at'>>;
      };
      synapses: {
        Row: Synapse;
        Insert: Omit<Synapse, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Synapse, 'id' | 'created_at' | 'updated_at'>>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      access_user_role: AccessUserRole;
      contact_status_enum: ContactStatus;
      conversation_status_enum: ConversationStatus;
      message_sender_type_enum: MessageSenderType;
      feedback_type_enum: FeedbackType;
      synapse_status_enum: SynapseStatus;
    };
  };
}
