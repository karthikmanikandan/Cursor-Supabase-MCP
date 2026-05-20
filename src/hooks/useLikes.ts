import { useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured, getSessionId } from '../lib/supabase';

interface LikeState {
  [trackId: string]: boolean;
}

interface LikeCount {
  [trackId: string]: number;
}

function readLocalLikes(): LikeState {
  try {
    const stored = localStorage.getItem('nextsound_likes');
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function readLocalCounts(): LikeCount {
  try {
    const stored = localStorage.getItem('nextsound_like_counts');
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

export function useLikes() {
  // Lazy initialization from localStorage (used in demo mode)
  const [likedTracks, setLikedTracks] = useState<LikeState>(() =>
    isSupabaseConfigured ? {} : readLocalLikes()
  );
  const [likeCounts, setLikeCounts] = useState<LikeCount>(() =>
    isSupabaseConfigured ? {} : readLocalCounts()
  );
  // Start loading=true when Supabase is configured so UI can show spinner
  const [isLoading, setIsLoading] = useState(isSupabaseConfigured);
  const sessionId = getSessionId();

  // Fetch from Supabase on mount (only when configured)
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    const client = supabase;
    Promise.all([
      client.from('liked_tracks').select('track_id').eq('user_session', sessionId),
      client.from('liked_tracks').select('track_id'),
    ])
      .then(([userRes, allRes]) => {
        if (!userRes.error && userRes.data) {
          const likeState: LikeState = {};
          userRes.data.forEach(({ track_id }: { track_id: string }) => {
            likeState[track_id] = true;
          });
          setLikedTracks(likeState);
        }
        if (!allRes.error && allRes.data) {
          const counts: LikeCount = {};
          allRes.data.forEach(({ track_id }: { track_id: string }) => {
            counts[track_id] = (counts[track_id] || 0) + 1;
          });
          setLikeCounts(counts);
        }
      })
      .catch((e) => {
        console.error('Error loading likes from Supabase:', e);
      })
      .finally(() => {
        setIsLoading(false);
      });
  // sessionId is stable (from localStorage), safe to omit from deps
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleLike = useCallback(async (trackId: string) => {
    const isLiked = likedTracks[trackId] || false;

    // Optimistic update
    setLikedTracks(prev => ({
      ...prev,
      [trackId]: !isLiked,
    }));
    setLikeCounts(prev => ({
      ...prev,
      [trackId]: Math.max(0, (prev[trackId] || 0) + (isLiked ? -1 : 1)),
    }));

    if (isSupabaseConfigured && supabase) {
      try {
        if (isLiked) {
          // Unlike: delete from Supabase
          await supabase
            .from('liked_tracks')
            .delete()
            .eq('track_id', trackId)
            .eq('user_session', sessionId);
        } else {
          // Like: insert into Supabase
          await supabase
            .from('liked_tracks')
            .upsert({
              track_id: trackId,
              user_session: sessionId,
              like_count: 1,
            }, { onConflict: 'track_id,user_session' });
        }
      } catch (e) {
        console.error('Error toggling like in Supabase:', e);
        // Revert optimistic update on error
        setLikedTracks(prev => ({ ...prev, [trackId]: isLiked }));
        setLikeCounts(prev => ({
          ...prev,
          [trackId]: Math.max(0, (prev[trackId] || 0) + (isLiked ? 1 : -1)),
        }));
      }
    } else {
      // Persist to localStorage
      const newLikes = { ...likedTracks, [trackId]: !isLiked };
      if (!newLikes[trackId]) delete newLikes[trackId];
      localStorage.setItem('nextsound_likes', JSON.stringify(newLikes));

      const newCounts = { ...likeCounts, [trackId]: Math.max(0, (likeCounts[trackId] || 0) + (isLiked ? -1 : 1)) };
      localStorage.setItem('nextsound_like_counts', JSON.stringify(newCounts));
    }
  }, [likedTracks, likeCounts, sessionId]);

  const isLiked = useCallback((trackId: string) => {
    return likedTracks[trackId] || false;
  }, [likedTracks]);

  const getLikeCount = useCallback((trackId: string) => {
    return likeCounts[trackId] || 0;
  }, [likeCounts]);

  const likedTrackIds = Object.keys(likedTracks).filter(id => likedTracks[id]);

  return {
    likedTracks,
    likedTrackIds,
    toggleLike,
    isLiked,
    getLikeCount,
    isLoading,
    isUsingSupabase: isSupabaseConfigured,
  };
}
