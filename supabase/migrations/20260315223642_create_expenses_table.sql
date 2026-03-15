/*
  # Create expenses table for personal expense tracker

  1. New Tables
    - `expenses`
      - `id` (uuid, primary key) - Unique identifier for each expense
      - `date` (date) - Date of the expense
      - `item` (text) - Name/description of the expense item
      - `amount` (numeric) - Amount spent
      - `currency` (text) - Currency code (NGN, USD, EUR, etc.)
      - `category` (text) - Category of expense (Food, Transport, Entertainment, etc.)
      - `notes` (text) - Optional notes about the expense
      - `created_at` (timestamptz) - Timestamp when record was created
      - `updated_at` (timestamptz) - Timestamp when record was last updated

  2. Security
    - Enable RLS on `expenses` table
    - Add policy for public access (since no auth is implemented)
    
  3. Notes
    - This is a personal expense tracker without authentication
    - All users can view and manage all expenses
    - Currency support includes NGN (Nigerian Naira) and other major currencies
*/

CREATE TABLE IF NOT EXISTS expenses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  date date NOT NULL DEFAULT CURRENT_DATE,
  item text NOT NULL,
  amount numeric(12, 2) NOT NULL,
  currency text NOT NULL DEFAULT 'NGN',
  category text NOT NULL,
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to expenses"
  ON expenses FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert access to expenses"
  ON expenses FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public update access to expenses"
  ON expenses FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete access to expenses"
  ON expenses FOR DELETE
  TO anon
  USING (true);

CREATE INDEX IF NOT EXISTS idx_expenses_date ON expenses(date DESC);
CREATE INDEX IF NOT EXISTS idx_expenses_category ON expenses(category);
CREATE INDEX IF NOT EXISTS idx_expenses_created_at ON expenses(created_at DESC);