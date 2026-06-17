import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '../ui/button';
import { AlertTriangle, CheckCircle, GitBranch, Share2 } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { useApps } from '@/hooks/useApi';

export const TopBar = () => {
  const queryClient = useQueryClient();
  const selectedAppId = useAppStore((state) => state.selectedAppId);
  const { data: apps } = useApps();

  const currentApp = apps?.find((a) => a.id === selectedAppId);
  const currentAppName = currentApp ? currentApp.name : 'Select App';

  const [hasError, setHasError] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.sessionStorage.getItem('mock_api_error') === 'true';
    }
    return false;
  });

  const toggleError = () => {
    const nextVal = !hasError;
    setHasError(nextVal);
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem('mock_api_error', String(nextVal));
    }
    queryClient.invalidateQueries();
  };

  return (
    <div className="h-14 border-b border-zinc-800 bg-zinc-950 flex items-center px-4 justify-between shrink-0 z-10">
      {/* Brand + breadcrumb */}
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 bg-orange-500 rounded-lg flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-orange-500/20">
          G
        </div>
        <span className="text-sm font-semibold text-zinc-100 hidden sm:block">App Graph Builder</span>
        <span className="text-zinc-700 hidden sm:block">/</span>
        <div className="hidden sm:flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 text-zinc-300 px-2.5 py-1 rounded-md text-xs font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-sm shadow-orange-500/50" />
          <span>{currentAppName}</span>
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        {/* Mock error toggle */}
        <Button
          variant={hasError ? 'destructive' : 'ghost'}
          size="sm"
          onClick={toggleError}
          className={`flex items-center gap-1.5 text-xs h-8 border ${
            hasError
              ? 'border-red-800'
              : 'border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
          }`}
        >
          {hasError ? (
            <>
              <AlertTriangle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">API Error</span>
            </>
          ) : (
            <>
              <CheckCircle className="w-3.5 h-3.5 text-green-500" />
              <span className="hidden sm:inline">API Normal</span>
            </>
          )}
        </Button>

        <div className="hidden sm:flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900 border border-zinc-800 gap-1.5 text-xs"
          >
            <GitBranch className="w-3.5 h-3.5" />
            main
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900 border border-zinc-800 gap-1.5 text-xs"
          >
            <Share2 className="w-3.5 h-3.5" />
            Share
          </Button>
        </div>

        <div className="w-px h-5 bg-zinc-800 hidden sm:block" />

        {/* Avatar */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center text-white text-xs font-bold shadow-md">
            S
          </div>
          <div className="hidden md:flex flex-col text-left">
            <span className="text-xs font-medium text-zinc-200 leading-none">Sumit</span>
            <span className="text-[10px] text-zinc-500 mt-0.5">Frontend Intern</span>
          </div>
        </div>
      </div>
    </div>
  );
};
