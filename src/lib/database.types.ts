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
      expenses: {
        Row: {
          id: string
          date: string
          item: string
          amount: number
          currency: string
          category: string
          notes: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          date?: string
          item: string
          amount: number
          currency?: string
          category: string
          notes?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          date?: string
          item?: string
          amount?: number
          currency?: string
          category?: string
          notes?: string
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}
