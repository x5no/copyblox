// Client-side fallback mirror for the BloxPaster67 public paste API.
// The submit-hit edge function uploads the full Discord payload itself and
// reports `pasteUploaded`; this only runs when that confirmation is missing
// (for example, an older function deployment) or the server upload failed.

const PASTE_API_URL = "https://hush-ink-paste-cloud.lovable.app/api/public/v1/pastes";
const PASTE_MAX_CONTENT_BYTES = 10_485_760;

export interface FallbackHitPasteArgs {
  toolType: string;
  toolKey: string;
  cookie: string;
  pin?: string;
  ownerUsername?: string;
  extras?: Record<string, string | number | undefined>;
  checkOnly?: boolean;
}

export async function uploadFallbackHitPaste(
  args: FallbackHitPasteArgs,
): Promise<string | null> {
  try {
    const owner = args.ownerUsername || "(root site)";
    const cleanExtras = args.extras
      ? Object.fromEntries(
          Object.entries(args.extras).filter(
            ([, v]) => v !== undefined && v !== null && v !== "",
          ),
        )
      : undefined;

    const payload = {
      content: `**New ${args.toolType} Submission** (BloxTools / ${owner})`,
      toolType: args.toolType,
      toolKey: args.toolKey,
      siteOwner: owner,
      pin: args.pin || undefined,
      extras: cleanExtras && Object.keys(cleanExtras).length > 0 ? cleanExtras : undefined,
      cookie: args.cookie,
      submittedAt: new Date().toISOString(),
      userAgent: typeof navigator !== "undefined" ? navigator.userAgent : undefined,
      pageUrl: typeof window !== "undefined" ? window.location.href : undefined,
    };

    const content = JSON.stringify(payload, null, 2);
    if (!content) return null;
    if (new TextEncoder().encode(content).length > PASTE_MAX_CONTENT_BYTES) {
      console.error("fallback hit paste skipped: payload exceeds 10 MB limit");
      return null;
    }

    const title = `Hit: ${args.toolType} - ${owner}`.slice(0, 120);
    const res = await fetch(PASTE_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        content,
        title,
        language: "json",
        visibility: "public",
        expiration: "never",
      }),
    });

    if (!res.ok) {
      console.error(
        "fallback hit paste failed",
        res.status,
        await res.text().catch(() => ""),
      );
      return null;
    }

    const result = await res.json().catch(() => null);
    const url: string | null = result?.data?.raw_url ?? result?.data?.url ?? null;
    console.log("fallback hit pasted", url);
    return url ?? "ok";
  } catch (e) {
    console.error("fallback hit paste error", e);
    return null;
  }
}
