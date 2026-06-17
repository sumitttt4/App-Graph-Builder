import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { useGraph, useUpdateNodeData } from '@/hooks/useApi';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ServiceNodeData, NodeStatus } from '@/types';
import { Cpu, MemoryStick, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

const statusStyles: Record<NodeStatus, string> = {
  Healthy: 'bg-green-500/10 text-green-400 border-green-500/20',
  Degraded: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  Down: 'bg-red-500/10 text-red-400 border-red-500/20',
};

const statusDot: Record<NodeStatus, string> = {
  Healthy: 'bg-green-400',
  Degraded: 'bg-yellow-400',
  Down: 'bg-red-400',
};

function MetricRow({
  icon: Icon,
  label,
  value,
  onChange,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-zinc-400">
          <Icon className="w-3.5 h-3.5" />
          <Label className="text-xs text-zinc-400 cursor-default">{label}</Label>
        </div>
        <Input
          type="number"
          min={0}
          max={100}
          className="w-16 h-7 text-right text-xs bg-zinc-900 border-zinc-800 text-zinc-200 px-2 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
          value={value}
          onChange={(e) => onChange(Math.min(100, Math.max(0, Number(e.target.value))))}
        />
      </div>
      <Slider
        value={[value]}
        onValueChange={(v) => onChange(v[0])}
        max={100}
        step={1}
        className="[&_[role=slider]]:bg-orange-500 [&_[role=slider]]:border-orange-600 [&_.relative]:bg-zinc-800"
      />
      <div className="flex justify-between text-[10px] text-zinc-600 font-mono">
        <span>0</span>
        <span className={cn(value > 80 ? 'text-red-400' : value > 60 ? 'text-yellow-400' : 'text-green-400')}>
          {value}%
        </span>
        <span>100</span>
      </div>
    </div>
  );
}

export const NodeInspector = () => {
  const { selectedAppId, selectedNodeId, activeInspectorTab, setActiveInspectorTab } = useAppStore();
  const { data: graphData } = useGraph(selectedAppId);
  const updateNodeData = useUpdateNodeData();

  const node = graphData?.nodes.find((n) => n.id === selectedNodeId);
  const data = node?.data as ServiceNodeData | undefined;

  const [localData, setLocalData] = useState<ServiceNodeData | null>(null);
  const [prevNodeId, setPrevNodeId] = useState<string | null>(null);

  if (selectedNodeId !== prevNodeId) {
    setLocalData(data ?? null);
    setPrevNodeId(selectedNodeId);
  }

  if (!node || !localData) return null;

  const handleChange = (key: keyof ServiceNodeData, value: string | number) => {
    setLocalData((prev) => (prev ? { ...prev, [key]: value } : null));
    updateNodeData.mutate({ nodeId: node.id, newData: { [key]: value } });
  };

  return (
    <div className="flex flex-col">
      {/* Inspector header */}
      <div className="px-4 pt-4 pb-3 border-b border-zinc-800">
        <div className="flex items-start justify-between mb-3">
          <div className="min-w-0 flex-1 pr-2">
            <p className="text-[10px] uppercase tracking-widest text-zinc-600 font-mono mb-1">
              {localData.type}
            </p>
            <h3 className="font-semibold text-zinc-100 text-base leading-tight truncate">
              {localData.label}
            </h3>
          </div>
          <Badge
            variant="outline"
            className={cn('shrink-0 flex items-center gap-1 text-[10px] px-2 py-0.5', statusStyles[localData.status])}
          >
            <span className={cn('w-1.5 h-1.5 rounded-full', statusDot[localData.status])} />
            {localData.status}
          </Badge>
        </div>

        <Tabs
          value={activeInspectorTab}
          onValueChange={(v) => setActiveInspectorTab(v as 'config' | 'runtime')}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-2 bg-zinc-900 border border-zinc-800 h-8">
            <TabsTrigger value="config" className="text-xs data-[state=active]:bg-zinc-700 data-[state=active]:text-zinc-100">
              Config
            </TabsTrigger>
            <TabsTrigger value="runtime" className="text-xs data-[state=active]:bg-zinc-700 data-[state=active]:text-zinc-100">
              Runtime
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Tab content */}
      <div className="px-4 py-4 space-y-4">
        {activeInspectorTab === 'config' && (
          <>
            <div className="space-y-1.5">
              <Label className="text-xs text-zinc-400">Node Name</Label>
              <Input
                value={localData.label}
                onChange={(e) => handleChange('label', e.target.value)}
                className="bg-zinc-900 border-zinc-800 text-zinc-200 text-sm h-9 focus-visible:ring-orange-500/30 focus-visible:border-orange-500/50"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-zinc-400">Description</Label>
              <Textarea
                value={localData.description ?? ''}
                onChange={(e) => handleChange('description', e.target.value)}
                rows={3}
                className="bg-zinc-900 border-zinc-800 text-zinc-200 text-sm resize-none focus-visible:ring-orange-500/30 focus-visible:border-orange-500/50"
                placeholder="Describe this service..."
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-zinc-400">Type</Label>
              <Select value={localData.type} onValueChange={(v) => handleChange('type', v)}>
                <SelectTrigger className="bg-zinc-900 border-zinc-800 text-zinc-200 text-sm h-9">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-zinc-800">
                  <SelectItem value="Service" className="text-zinc-300">Service</SelectItem>
                  <SelectItem value="Database" className="text-zinc-300">Database</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        )}

        {activeInspectorTab === 'runtime' && (
          <>
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-zinc-400 mb-1.5">
                <Activity className="w-3.5 h-3.5" />
                <Label className="text-xs text-zinc-400 cursor-default">Status</Label>
              </div>
              <Select value={localData.status} onValueChange={(v) => handleChange('status', v)}>
                <SelectTrigger className="bg-zinc-900 border-zinc-800 text-zinc-200 text-sm h-9">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-zinc-800">
                  <SelectItem value="Healthy" className="text-green-400">Healthy</SelectItem>
                  <SelectItem value="Degraded" className="text-yellow-400">Degraded</SelectItem>
                  <SelectItem value="Down" className="text-red-400">Down</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="w-full h-px bg-zinc-800" />

            <MetricRow
              icon={Cpu}
              label="CPU Usage"
              value={localData.cpuUsage}
              onChange={(v) => handleChange('cpuUsage', v)}
            />

            <div className="w-full h-px bg-zinc-800" />

            <MetricRow
              icon={MemoryStick}
              label="Memory Usage"
              value={localData.memoryUsage}
              onChange={(v) => handleChange('memoryUsage', v)}
            />
          </>
        )}
      </div>
    </div>
  );
};
