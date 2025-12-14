-- MAGIC WORLD CHAT UPGRADE (Message Types + Reactions)

-- Drop if message_type already exists (safe for re-run)
ALTER TABLE public.messages 
  ADD COLUMN IF NOT EXISTS message_type TEXT NOT NULL DEFAULT 'text';

-- Restrict allowed message types
ALTER TABLE public.messages 
  ADD CONSTRAINT message_type_valid CHECK (
    message_type IN (
      'text',
      'image',
      'voice',
      'video',
      'spell_scroll',
      'item_preview'
    )
  );

-- Add reactions array (D)
ALTER TABLE public.messages 
  ADD COLUMN IF NOT EXISTS reactions TEXT[] DEFAULT ARRAY[]::TEXT[];

-- Optional: Add index for faster filtering by type
CREATE INDEX IF NOT EXISTS idx_messages_type 
  ON public.messages(message_type);

-- Optional: Add index for reaction search (emoji filtering)
CREATE INDEX IF NOT EXISTS idx_messages_reactions 
  ON public.messages USING GIN(reactions);