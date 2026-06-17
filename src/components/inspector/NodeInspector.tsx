import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { useGraph, useUpdateNodeData } from '@/hooks/useApi';
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ServiceNodeData } from '@/types';

export const NodeInspector = () => {
  const { selectedAppId, selectedNodeId, activeInspectorTab, setActiveInspectorTab } = useAppStore();
  const { data: graphData } = useGraph(selectedAppId);
  const updateNodeData = useUpdateNodeData();

  const node = graphData?.nodes.find((n) => n.id === selectedNodeId);
  const data = node?.data as ServiceNodeData | undefined;

  // Local state for synced inputs to avoid laggy feeling on slider
  const [localData, setLocalData] = useState<ServiceNodeData | null>(null);

  // Sync state manually to avoid react-hooks/set-state-in-effect warning
  // and handle initialization properly when data changes.
  const [prevNodeId, setPrevNodeId] = useState<string | null>(null);
  
  if (selectedNodeId !== prevNodeId) {
    setLocalData(data || null);
    setPrevNodeId(selectedNodeId);
  }

  if (!node || !localData) return null;

  const handleChange = (key: keyof ServiceNodeData, value: string | number) => {
    setLocalData(prev => prev ? { ...prev, [key]: value } : null);
    
    // Optimistically update cache
    updateNodeData.mutate({
      nodeId: node.id,
      newData: { [key]: value }
    });
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-lg truncate pr-2">{localData.label}</h3>
          <Badge 
            variant="outline"
            className={`
              ${localData.status === 'Healthy' ? 'bg-green-500/10 text-green-500 border-green-500/20' : ''}
              ${localData.status === 'Degraded' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' : ''}
              ${localData.status === 'Down' ? 'bg-red-500/10 text-red-500 border-red-500/20' : ''}
            `}
          >
            {localData.status}
          </Badge>
        </div>
        
        <Tabs value={activeInspectorTab} onValueChange={(v: string) => setActiveInspectorTab(v as 'config'|'runtime')} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="config">Config</TabsTrigger>
            <TabsTrigger value="runtime">Runtime</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="p-4 flex-1 overflow-y-auto">
        {activeInspectorTab === 'config' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Node Name</Label>
              <Input 
                value={localData.label} 
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange('label', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea 
                value={localData.description || ''} 
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => handleChange('description', e.target.value)}
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label>Type</Label>
              <Select value={localData.type} onValueChange={(v: string) => handleChange('type', v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Service">Service</SelectItem>
                  <SelectItem value="Database">Database</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {activeInspectorTab === 'runtime' && (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Simulated Status</Label>
              <Select value={localData.status} onValueChange={(v: string) => handleChange('status', v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Healthy">Healthy</SelectItem>
                  <SelectItem value="Degraded">Degraded</SelectItem>
                  <SelectItem value="Down">Down</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>CPU Usage (%)</Label>
                <Input 
                  type="number" 
                  min={0} 
                  max={100} 
                  className="w-20 text-right"
                  value={localData.cpuUsage}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange('cpuUsage', Number(e.target.value))}
                />
              </div>
              <Slider 
                value={[localData.cpuUsage]} 
                onValueChange={(v: number[]) => handleChange('cpuUsage', v[0])}
                max={100} 
                step={1}
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Memory Usage (%)</Label>
                <Input 
                  type="number" 
                  min={0} 
                  max={100} 
                  className="w-20 text-right"
                  value={localData.memoryUsage}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange('memoryUsage', Number(e.target.value))}
                />
              </div>
              <Slider 
                value={[localData.memoryUsage]} 
                onValueChange={(v: number[]) => handleChange('memoryUsage', v[0])}
                max={100} 
                step={1}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};