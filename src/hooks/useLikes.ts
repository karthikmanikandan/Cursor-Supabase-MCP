import { useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured, getSessionId } from '../lib/supabase';

interface LikeState {
  [trackId: string]: boolean;
}

interface LikeCount {
  [trackId: string]: number;
}

export function useLikes() {
  const [likedTracks, setLikedTracks] = useState<LikeState>({});
  const [likeCounts, setLikeCounts] = useState<LikeCount>({});
  const [isLoading, setIsLoading] = useState(false);
  const sessionId = getSessionId();

  // Load likes from localStorage (fallback) or Supabase
  useEffect(() => {
    if (isSupabaseConfigured) {
      loadLikesFromSupabase();
    } else {
      loadLikesFromLocalStorage();
    }
  }, []);

  function loadLikesFromLocalStorage() {
    try {
      const stored = localStorage.getItem('nextsound_likes');
      if (stored) {
        setLikedTracks(JSON.parse(stored));
      }
      const storedCounts = localStorage.getItem('nextsound_like_counts');
      if (storedCounts) {
        setLikeCounts(JSON.parse(storedCounts));
      }
    } catch (e) {
      console.error('Error loading likes from localStorage:', e);
    }
  }

  async function loadLikesFromSupabase() {
    if (!supabase) return;
    setIsLoading(true);
    try {
      // Load user's liked tracks
      const { data: userLikes, error: userError } = await supabase
        .from('liked_tracks')
        .select('track_id')
        .eq('user_session', sessionId);

      if (!userError && userLikes) {
        const likeState: LikeState = {};
        userLikes.forEach(({ track_id }) => {
          likeState[track_id] = true;
        });
        setLikedTracks(likeState);
      }

      // Load total like counts for all tracks
      const { data: allLikes, error: countError } = await supabase
        .from('liked_tracks')
        .select('track_id');

      if (!countError && allLikes) {
        const counts: LikeCount = {};
        allLikes.forEach(({ track_id }) => {
          counts[track_id] = (counts[track_id] || 0) + 1;
        });
        setLikeCounts(counts);
      }
    } catch (e) {
      console.error('Error loading likes from Supabase:', e);
    } finally {
      setIsLoading(false);
    }
  }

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
