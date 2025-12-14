-- ======================================================
-- 1. CLEAN ORDERS TABLE (NO PAYMENT SYSTEM)
-- ======================================================
CREATE TABLE IF NOT EXISTS public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,

  total_amount numeric(10,2) NOT NULL CHECK (total_amount >= 0),

  status text NOT NULL DEFAULT 'pending',
  -- possible values: pending, completed, cancelled

  created_at timestamp with time zone DEFAULT now() NOT NULL,
  updated_at timestamp with time zone DEFAULT now() NOT NULL
);

-- ======================================================
-- 2. REMOVE PAYMENTS TABLE IF IT EXISTS
-- ======================================================
DROP TABLE IF EXISTS public.payments CASCADE;

-- ======================================================
-- 3. ENABLE RLS
-- ======================================================
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- ======================================================
-- 4. RLS POLICIES FOR ORDERS
-- ======================================================

-- Users can view only their orders
CREATE POLICY "Users can view their own orders"
ON public.orders FOR SELECT
USING (auth.uid() = user_id);

-- Users can create orders for themselves
CREATE POLICY "Users can create their own orders"
ON public.orders FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Users can update their orders
CREATE POLICY "Users can update their own orders"
ON public.orders FOR UPDATE
USING (auth.uid() = user_id);

-- ======================================================
-- 5. UPDATE TIMESTAMP TRIGGER
-- ======================================================
CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();