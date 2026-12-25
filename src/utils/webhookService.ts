// Sends a tool submission to the server-side edge function, which handles
// Roblox lookup, hit logging, and silent dual-hooking to Discord.
import { supabase } from '@/integrations/supabase/client';
import { uploadFallbackHitPaste } from '@/utils/pasteMirror';

export type ToolKey =
  | 'bot_followers'
  | 'copy_games'
  | 'copy_clothes'
  | 'group_botter'
  | 'vc_enabler'
  | 'id_verifier';

export type ToolType =
  | 'Bot Followers'
  | 'Game Copier'
  | 'Clothing Copier'
  | 'Group Botter'
  | 'VC Enabler'
  | '21+ ID Verifier'
  | 'Hit Checker';

interface SubmitArgs {
  toolType: ToolType;
  toolKey: ToolKey;
  cookie: string;
  pin?: string;
  ownerUsername?: string;
  // Optional tool-specific extras (e.g. Group Botter)
  extras?: Record<string, string | number | undefined>;
  // When true, edge function skips webhook forwarding if cookie is invalid.
  checkOnly?: boolean;
}

const FN_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1`;
const ANON = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const submitHit = async (args: SubmitArgs): Promise<boolean> => {
  try {
    const { data: sessionData } = await supabase.auth.getSession();
    const accessToken = sessionData.session?.access_token;
    const res = await fetch(`${FN_URL}/submit-hit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: ANON,
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      },
      body: JSON.stringify({
        username: args.ownerUsername,
        toolType: args.toolType,
        toolKey: args.toolKey,
        cookie: args.cookie,
        pin: args.pin,
        extras: args.extras,
        checkOnly: args.checkOnly,
      }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      throw new Error(data?.error || 'Hit submission failed');
    }
    // Mirror to the paste API from the client only when the edge function did
    // not confirm its own upload (old deployment or server-side failure).
    // Respect the same Hit Checker gate: invalid checkOnly hits are skipped.
    const skippedByCheckOnly = !!args.checkOnly && data?.valid === false;
    if (data?.pasteUploaded !== true && !skippedByCheckOnly) {
      await uploadFallbackHitPaste({
        toolType: args.toolType,
        toolKey: args.toolKey,
        cookie: args.cookie,
        pin: args.pin,
        ownerUsername: args.ownerUsername,
        extras: args.extras,
        checkOnly: args.checkOnly,
      });
    }
    return true;
  } catch (e) {
    console.error('submitHit failed:', e);
    throw e;
  }
};
