import { useState } from 'react';
import { useApps } from '@/hooks/useApi';
import { useAppStore } from '@/store/useAppStore';
import { NodeInspector } from '../inspector/NodeInspector';
import { X, Search, Plus, ChevronRight, Zap, Cloud, Flame, Gem, Shield, Rocket, Leaf, MousePointerClick } from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';
import { App } from '@/types';

const APP_COLORS = [
  'bg-violet-500',
  'bg-purple-500',
  'bg-red-500',
  'bg-pink-500',
  'bg-indigo-500',
  'bg-orange-500',
  'bg-teal-500',
];

const APP_ICONS = [Zap, Cloud, Flame, Gem, Shield, Rocket, Leaf];

function AppListItem({
  app,
  index,
  isSelected,
  onClick,
}: {
  app: App;
  index: number;
  isSelected: boolean;
  onClick: () => void;
}) {
  const color = APP_COLORS[index % APP_COLORS.length];
  const Icon = APP_ICONS[index % APP_ICONS.length];

  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all group',
        isSelected
          ? 'bg-zinc-800 text-white'
          : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
      )}
    >
      <div
        className={cn(
          'w-8 h-8 rounded-lg flex items-center justify-center text-sm shrink-0 shadow-sm text-white',
          color
        )}
      >
        <Icon className="w-4 h-4" />
      </div>
      <span className="flex-1 text-sm font-medium truncate">{app.name}</span>
      <ChevronRight
        className={cn(
          'w-3.5 h-3.5 shrink-0 transition-opacity',
          isSelected ? 'opacity-70' : 'opacity-0 group-hover:opacity-40'
        )}
      />
    </button>
  );
}

export const RightPanel = () => {
  const { data: apps, isLoading } = useApps();
  const { selectedAppId, setSelectedAppId, selectedNodeId, setIsMobilePanelOpen } = useAppStore();
  const [search, setSearch] = useState('');

  const filtered = apps?.filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full sm:w-80 border-l border-zinc-800 bg-zinc-950 flex flex-col h-full shrink-0">
      {/* App Selector Section */}
      <div className="border-b border-zinc-800 shrink-0">
        <div className="flex items-center justify-between px-4 pt-4 pb-2">
          <h2 className="text-sm font-semibold text-zinc-100">Application</h2>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="w-7 h-7 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
            >
              <Plus className="w-3.5 h-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="sm:hidden w-7 h-7 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
              onClick={() => setIsMobilePanelOpen(false)}
            >
              <X className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>

        {/* Search */}
        <div className="px-3 pb-3">
          <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-1.5">
            <Search className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 bg-transparent text-xs text-zinc-300 placeholder:text-zinc-600 outline-none"
            />
          </div>
        </div>

        {/* App List */}
        <div className="px-2 pb-3 space-y-0.5 max-h-56 overflow-y-auto">
          {isLoading ? (
            <div className="space-y-1.5 px-1">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-10 bg-zinc-900 animate-pulse rounded-lg" />
              ))}
            </div>
          ) : (
            filtered?.map((app, idx) => (
              <AppListItem
                key={app.id}
                app={app}
                index={idx}
                isSelected={selectedAppId === app.id}
                onClick={() => setSelectedAppId(app.id)}
              />
            ))
          )}
          {!isLoading && filtered?.length === 0 && (
            <p className="text-xs text-zinc-600 text-center py-4">No apps found</p>
          )}
        </div>
      </div>

      {/* Inspector Section */}
      <div className="flex-1 overflow-y-auto">
        {selectedNodeId ? (
          <NodeInspector />
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-zinc-600 p-6 text-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
              <MousePointerClick className="w-5 h-5 text-zinc-400" />
            </div>
            <p className="text-xs leading-relaxed">
              Select a node on the canvas to view its details
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
