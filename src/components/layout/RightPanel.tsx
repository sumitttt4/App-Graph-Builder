import { useApps } from '@/hooks/useApi';
import { useAppStore } from '@/store/useAppStore';
import { NodeInspector } from '../inspector/NodeInspector';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Menu } from 'lucide-react';
import { Button } from '../ui/button';

export const RightPanel = () => {
  const { data: apps, isLoading } = useApps();
  const { selectedAppId, setSelectedAppId, selectedNodeId, setIsMobilePanelOpen } = useAppStore();

  return (
    <div className="w-full sm:w-80 border-l bg-background flex flex-col h-full shrink-0 relative">
      <div className="p-4 border-b shrink-0 flex items-center justify-between sm:block">
        <div className="flex-1">
          <h2 className="text-sm font-semibold mb-2">Application</h2>
          {isLoading ? (
            <div className="h-9 bg-muted animate-pulse rounded-md w-full" />
          ) : (
            <Select value={selectedAppId || undefined} onValueChange={setSelectedAppId}>
              <SelectTrigger>
                <SelectValue placeholder="Select an app" />
              </SelectTrigger>
              <SelectContent>
                {apps?.map((app) => (
                  <SelectItem key={app.id} value={app.id}>
                    {app.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          className="sm:hidden ml-2" 
          onClick={() => setIsMobilePanelOpen(false)}
        >
          <Menu className="w-5 h-5" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {selectedNodeId ? (
          <NodeInspector />
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-muted-foreground p-6 text-center text-sm">
            <div className="w-12 h-12 bg-muted rounded-full mb-3 flex items-center justify-center">
              <span className="text-xl">👆</span>
            </div>
            Select a node on the canvas to view its details
          </div>
        )}
      </div>
    </div>
  );
};
