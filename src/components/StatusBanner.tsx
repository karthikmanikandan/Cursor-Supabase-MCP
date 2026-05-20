import React from 'react';
import { Database, Info } from 'lucide-react';
import { isSupabaseConfigured } from '../lib/supabase';

export const StatusBanner: React.FC = () => {
  if (isSupabaseConfigured) {
    return (
      <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/30 text-green-400 text-xs px-3 py-2 rounded-lg mb-4">
        <Database size={14} />
        <span>Connected to Supabase — likes are persisted in the database</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs px-3 py-2 rounded-lg mb-4">
      <Info size={14} />
      <span>Demo mode — likes saved locally. Add Supabase credentials to enable persistence.</span>
    </div>
  );
};
