import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '../ui/button';
import { AlertTriangle, CheckCircle } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { useApps } from '@/hooks/useApi';

export const TopBar = () => {
  const queryClient = useQueryClient();
  const selectedAppId = useAppStore((state) => state.selectedAppId);
  const { data: apps } = useApps();

  const currentApp = apps?.find(a => a.id === selectedAppId);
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
    // Refetch active queries to immediately show error/success
    queryClient.invalidateQueries();
  };

  return (
    <div className="h-14 border-b bg-card flex items-center px-6 justify-between shrink-0 z-10">
      <div className="flex items-center gap-2.5 font-semibold">
        <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center text-primary-foreground text-sm font-bold shadow-md shadow-primary/20">
          G
        </div>
        <span className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
          App Graph Builder
        </span>
        <span className="text-zinc-700 font-normal mx-1 hidden sm:inline">/</span>
        <div className="hidden sm:flex items-center gap-2 bg-zinc-900 border border-zinc-800 text-zinc-300 px-3 py-1 rounded-lg text-xs font-medium font-sans">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span>{currentAppName}</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        {/* Mock API Error Toggle */}
        <Button
          variant={hasError ? 'destructive' : 'outline'}
          size="sm"
          onClick={toggleError}
          className="flex items-center gap-2 text-xs h-8 border-dashed"
        >
          {hasError ? (
            <>
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Simulated: Error API</span>
            </>
          ) : (
            <>
              <CheckCircle className="w-3.5 h-3.5 text-green-500" />
              <span>Simulated: Normal API</span>
            </>
          )}
        </Button>

        <a 
          href="https://github.com" 
          target="_blank" 
          rel="noreferrer"
          className="text-muted-foreground hover:text-foreground transition-colors hidden sm:block"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
          </svg>
        </a>

        <div className="w-px h-6 bg-border hidden sm:block"></div>

        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-500 to-amber-500 flex items-center justify-center text-white text-xs font-bold shadow-inner">
            JD
          </div>
          <div className="hidden md:flex flex-col text-left">
            <span className="text-xs font-medium leading-none font-sans">Sumit</span>
            <span className="text-[10px] text-muted-foreground mt-0.5 font-sans">Frontend Intern</span>
          </div>
        </div>
      </div>
    </div>
  );
};
