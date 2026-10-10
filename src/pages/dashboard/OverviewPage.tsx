import React, { useEffect, useMemo, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Activity, Coins, Trophy, Skull, Crown, Copy, ExternalLink, ArrowRight, Loader2, Webhook, AtSign, Users, Settings } from 'lucide-react';
import { toast } from 'sonner';
import type { DashboardProfile } from './DashboardLayout';
import { getRank, RANK_EFFECT_CLASS } from '@/config/toolsConfig';

interface HitRow {
  id: string;
  tool_type: string;
  roblox_username: string | null;
  roblox_robux: number | null;
  roblox_rap: number | null;
  roblox_has_korblox: boolean | null;
  roblox_has_headless: boolean | null;
  roblox_headshot_url: string | null;
  created_at: string;
}

const OverviewPage = () => {
  const { profile } = useOutletContext<{ profile: DashboardProfile }>();
  const [hits, setHits] = useState<HitRow[] | null>(null);
  const siteUrl = `${window.location.origin}/${profile.username}`;

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('hits')
        .select('id, tool_type, roblox_username, roblox_robux, roblox_rap, roblox_has_korblox, roblox_has_headless, roblox_headshot_url, created_at')
        .eq('owner_id', profile.id)
        .order('created_at', { ascending: false })
        .limit(500);
      setHits((data as HitRow[]) ?? []);
    })();
  }, [profile.id]);

  const stats = useMemo(() => {
    if (!hits) return null;
    let robux = 0, rap = 0, korblox = 0, headless = 0;
    for (const h of hits) {
      robux += h.roblox_robux ?? 0;
      rap += h.roblox_rap ?? 0;
      if (h.roblox_has_korblox) korblox++;
      if (h.roblox_has_headless) headless++;
    }
    return { total: hits.length, robux, rap, korblox, headless };
  }, [hits]);

  if (!stats) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  const rank = getRank(stats.total);
  const recent = hits!.slice(0, 5);

  const copy = () => { navigator.clipboard.writeText(siteUrl); toast.success('Link copied'); };

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div>
        <div className="text-sm text-muted-foreground">Welcome back</div>
        <h1 className="text-3xl sm:text-4xl font-bold mt-1">@{profile.username}</h1>
        <div className="mt-2 text-muted-foreground">
          You are{' '}
          <span className={`text-primary font-semibold ${RANK_EFFECT_CLASS[rank.current.effect]}`}>
            {rank.current.name}
          </span>
          {rank.next && (
            <> — {rank.next.min - stats.total} hits to{' '}
              <span className={RANK_EFFECT_CLASS[rank.next.effect]}>{rank.next.name}</span>
            </>
          )}
        </div>
      </div>

      {/* Site URL */}
      <div className="blox-card p-5 sm:p-6">
        <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Your site link</div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <code className="flex-1 bg-black/40 border border-white/10 rounded-md px-4 py-3 text-primary break-all text-sm">
            {siteUrl}
          </code>
          <div className="flex gap-2">
            <button onClick={copy} className="flex-1 sm:flex-none px-4 py-3 bg-primary/15 hover:bg-primary/25 rounded-md inline-flex items-center justify-center gap-2 text-sm font-medium">
              <Copy className="h-4 w-4" /> Copy
            </button>
            <a href={siteUrl} target="_blank" rel="noopener noreferrer" className="flex-1 sm:flex-none px-4 py-3 bg-primary/15 hover:bg-primary/25 rounded-md inline-flex items-center justify-center gap-2 text-sm font-medium">
              <ExternalLink className="h-4 w-4" /> Open
            </a>
          </div>
        </div>
      </div>

      {/* Big stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatBig icon={<Activity className="h-5 w-5" />} label="Total hits" value={stats.total.toLocaleString()} />
        <StatBig icon={<Coins className="h-5 w-5" />} label="Robux" value={stats.robux.toLocaleString()} />
        <StatBig icon={<Trophy className="h-5 w-5" />} label="RAP" value={stats.rap.toLocaleString()} />
        <StatBig icon={<Crown className="h-5 w-5" />} label="Rare bundles" value={`${stats.korblox + stats.headless}`} sub={`${stats.korblox} Korblox · ${stats.headless} Headless`} />
      </div>

      {/* Recent hits */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-semibold">Recent hits</h2>
          <Link to="/dashboard/hits" className="text-sm text-primary inline-flex items-center gap-1 hover:underline">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {recent.length === 0 ? (
          <div className="blox-card p-8 text-center text-muted-foreground">
            No hits yet. Share your site link to get started.
          </div>
        ) : (
          <div className="space-y-2">
            {recent.map((h) => (
              <Link
                key={h.id}
                to="/dashboard/hits"
                className="blox-card p-3 flex items-center gap-3 hover:bg-primary/5 transition-colors"
              >
                {h.roblox_headshot_url ? (
                  <img src={h.roblox_headshot_url} alt="" className="w-12 h-12 rounded-md bg-black/40 object-cover shrink-0" />
                ) : (
                  <div className="w-12 h-12 rounded-md bg-black/40 shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate flex items-center gap-2">
                    {h.roblox_username || 'Unknown'}
                    {h.roblox_has_korblox && <Skull className="h-3.5 w-3.5 text-red-400" />}
                    {h.roblox_has_headless && <Crown className="h-3.5 w-3.5 text-yellow-400" />}
                  </div>
                  <div className="text-xs text-muted-foreground truncate">
                    {h.tool_type} · {h.roblox_robux ?? 0} R$ · {h.roblox_rap ?? 0} RAP
                  </div>
                </div>
                <div className="text-xs text-muted-foreground shrink-0">
                  {timeAgo(h.created_at)}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="text-xl font-semibold mb-3">Quick actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <QuickAction to="/dashboard/webhooks" icon={<Webhook className="h-5 w-5" />} label="Webhooks" />
          <QuickAction to="/dashboard/subdomain" icon={<AtSign className="h-5 w-5" />} label="Subdomain" />
          <QuickAction to="/dashboard/referrals" icon={<Users className="h-5 w-5" />} label="Referrals" />
          <QuickAction to="/dashboard/settings" icon={<Settings className="h-5 w-5" />} label="Settings" />
        </div>
      </div>
    </div>
  );
};

const StatBig = ({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub?: string }) => (
  <div className="blox-card p-5">
    <div className="flex items-center gap-2 text-muted-foreground text-xs uppercase tracking-wider">
      <span className="text-primary">{icon}</span>
      {label}
    </div>
    <div className="text-3xl font-bold mt-2">{value}</div>
    {sub && <div className="text-xs text-muted-foreground mt-1">{sub}</div>}
  </div>
);

const QuickAction = ({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) => (
  <Link to={to} className="blox-card p-4 flex items-center gap-3 hover:bg-primary/5 transition-colors group">
    <span className="text-primary">{icon}</span>
    <span className="font-medium flex-1">{label}</span>
    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
  </Link>
);

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const s = Math.floor(diff / 1000);
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

export default OverviewPage;
