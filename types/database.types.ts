export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          username: string
          full_name: string | null
          avatar_url: string | null
          bio: string | null
          website: string | null
          location: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          username: string
          full_name?: string | null
          avatar_url?: string | null
          bio?: string | null
          website?: string | null
          location?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          username?: string
          full_name?: string | null
          avatar_url?: string | null
          bio?: string | null
          website?: string | null
          location?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      communities: {
        Row: {
          id: string
          titulo: string
          descricao: string
          categoria: string
          imagem_url: string | null
          banner_url: string | null
          status: 'ativo' | 'inativo' | 'arquivado'
          regras: string | null
          owner_id: string
          members_count: number
          posts_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          titulo: string
          descricao: string
          categoria: string
          imagem_url?: string | null
          banner_url?: string | null
          status?: 'ativo' | 'inativo' | 'arquivado'
          regras?: string | null
          owner_id: string
          members_count?: number
          posts_count?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          titulo?: string
          descricao?: string
          categoria?: string
          imagem_url?: string | null
          banner_url?: string | null
          status?: 'ativo' | 'inativo' | 'arquivado'
          regras?: string | null
          owner_id?: string
          members_count?: number
          posts_count?: number
          created_at?: string
          updated_at?: string
        }
      }
      community_members: {
        Row: {
          id: string
          community_id: string
          user_id: string
          role: 'owner' | 'moderator' | 'member'
          joined_at: string
        }
        Insert: {
          id?: string
          community_id: string
          user_id: string
          role?: 'owner' | 'moderator' | 'member'
          joined_at?: string
        }
        Update: {
          id?: string
          community_id?: string
          user_id?: string
          role?: 'owner' | 'moderator' | 'member'
          joined_at?: string
        }
      }
      posts: {
        Row: {
          id: string
          author_id: string
          community_id: string | null
          content: string
          media_url: string | null
          media_type: 'image' | 'video' | 'none' | null
          likes_count: number
          comments_count: number
          shares_count: number
          is_pinned: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          author_id: string
          community_id?: string | null
          content: string
          media_url?: string | null
          media_type?: 'image' | 'video' | 'none' | null
          likes_count?: number
          comments_count?: number
          shares_count?: number
          is_pinned?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          author_id?: string
          community_id?: string | null
          content?: string
          media_url?: string | null
          media_type?: 'image' | 'video' | 'none' | null
          likes_count?: number
          comments_count?: number
          shares_count?: number
          is_pinned?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      likes: {
        Row: {
          id: string
          post_id: string
          user_id: string
          created_at: string
        }
        Insert: {
          id?: string
          post_id: string
          user_id: string
          created_at?: string
        }
        Update: {
          id?: string
          post_id?: string
          user_id?: string
          created_at?: string
        }
      }
      comments: {
        Row: {
          id: string
          post_id: string
          author_id: string
          parent_comment_id: string | null
          content: string
          likes_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          post_id: string
          author_id: string
          parent_comment_id?: string | null
          content: string
          likes_count?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          post_id?: string
          author_id?: string
          parent_comment_id?: string | null
          content?: string
          likes_count?: number
          created_at?: string
          updated_at?: string
        }
      }
      follows: {
        Row: {
          id: string
          follower_id: string
          following_id: string
          created_at: string
        }
        Insert: {
          id?: string
          follower_id: string
          following_id: string
          created_at?: string
        }
        Update: {
          id?: string
          follower_id?: string
          following_id?: string
          created_at?: string
        }
      }
      messages: {
        Row: {
          id: string
          sender_id: string
          receiver_id: string
          content: string
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          sender_id: string
          receiver_id: string
          content: string
          is_read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          sender_id?: string
          receiver_id?: string
          content?: string
          is_read?: boolean
          created_at?: string
        }
      }
    }
    Views: {
      feed_posts: {
        Row: {
          id: string
          author_id: string
          community_id: string | null
          content: string
          media_url: string | null
          media_type: 'image' | 'video' | 'none' | null
          likes_count: number
          comments_count: number
          shares_count: number
          is_pinned: boolean
          created_at: string
          updated_at: string
          username: string
          full_name: string | null
          avatar_url: string | null
          community_titulo: string | null
          community_categoria: string | null
          user_has_liked: boolean
        }
      }
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
