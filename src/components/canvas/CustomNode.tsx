import { memo, useState } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { ServiceNodeData } from '@/types';
import { Database, Server, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

export const CustomNode = memo(({ data, selected }: NodeProps & { data: ServiceNodeData }) => {
  const isDB = data.type === 'Database';
  const Icon = isDB ? Database : Server;
  const [activeTab, setActiveTab] = useState<'cpu' | 'mem' | 'disk' | 'reg'>('cpu');

  // Map 0-100 value to fractional values similar to screenshot (0.02, 0.05 etc)
  const cpuVal = (data.cpuUsage / 100).toFixed(2);
  const memVal = `${((data.memoryUsage / 100) * 16).toFixed(2)} GB`;
  const diskVal = "10.00 GB";
  const regionVal = "1";

  // Tab values to display in the header preview row
  const getTabVal = () => {
    switch (activeTab) {
      case 'cpu': return cpuVal;
      case 'mem': return memVal;
      case 'disk': return diskVal;
      case 'reg': return regionVal;
    }
  };

  // Slider progress percentage
  const progressPercent = activeTab === 'cpu' ? data.cpuUsage : data.memoryUsage;

  return (
    <div className={cn(
      "rounded-xl border bg-black text-white shadow-xl w-[250px] transition-all font-sans relative overflow-hidden",
      selected ? "border-primary ring-2 ring-primary/20 shadow-primary/10" : "border-zinc-800"
    )}>
      {/* Top Handle */}
      <Handle 
        type="target" 
        position={Position.Top} 
        className="w-2.5 h-2.5 bg-zinc-950 border border-zinc-700 hover:bg-primary transition-colors" 
      />

      <div className="p-3 flex flex-col gap-2.5">
        {/* Node Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className={cn(
              "p-1.5 rounded-lg border",
              isDB 
                ? "bg-blue-500/10 text-blue-400 border-blue-500/20" 
                : "bg-orange-500/10 text-orange-400 border-orange-500/20"
            )}>
              <Icon className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-semibold text-xs tracking-tight">{data.label}</h3>
              <p className="text-[9px] text-zinc-500 font-mono tracking-wider uppercase">{data.type}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] font-bold text-green-500 border border-green-500/20 bg-green-500/5 px-1.5 py-0.5 rounded font-mono">
              $0.03/HR
            </span>
            <button className="text-zinc-500 hover:text-zinc-300 transition-colors p-0.5">
              <Settings className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Metrics Preview Row */}
        <div className="grid grid-cols-4 text-center mt-0.5">
          <div className="flex flex-col">
            <span className="text-[9px] text-zinc-500 uppercase font-mono">CPU</span>
            <span className={cn("text-[10px] font-semibold mt-0.5 font-mono", activeTab === 'cpu' ? "text-white" : "text-zinc-400")}>{cpuVal}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] text-zinc-500 uppercase font-mono">Memory</span>
            <span className={cn("text-[10px] font-semibold mt-0.5 font-mono", activeTab === 'mem' ? "text-white" : "text-zinc-400")}>{memVal}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] text-zinc-500 uppercase font-mono">Disk</span>
            <span className={cn("text-[10px] font-semibold mt-0.5 font-mono", activeTab === 'disk' ? "text-white" : "text-zinc-400")}>{diskVal}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] text-zinc-500 uppercase font-mono">Region</span>
            <span className={cn("text-[10px] font-semibold mt-0.5 font-mono", activeTab === 'reg' ? "text-white" : "text-zinc-400")}>{regionVal}</span>
          </div>
        </div>

        {/* Tab Controls Selector */}
        <div className="bg-zinc-900/50 border border-zinc-800 p-0.5 rounded-lg grid grid-cols-4 text-[9px] font-medium text-zinc-400">
          <button 
            onClick={() => setActiveTab('cpu')}
            className={cn("py-0.5 rounded transition-all", activeTab === 'cpu' && "bg-zinc-800 text-white shadow-sm")}
          >
            CPU
          </button>
          <button 
            onClick={() => setActiveTab('mem')}
            className={cn("py-0.5 rounded transition-all", activeTab === 'mem' && "bg-zinc-800 text-white shadow-sm")}
          >
            Memory
          </button>
          <button 
            onClick={() => setActiveTab('disk')}
            className={cn("py-0.5 rounded transition-all", activeTab === 'disk' && "bg-zinc-800 text-white shadow-sm")}
          >
            Disk
          </button>
          <button 
            onClick={() => setActiveTab('reg')}
            className={cn("py-0.5 rounded transition-all", activeTab === 'reg' && "bg-zinc-800 text-white shadow-sm")}
          >
            Region
          </button>
        </div>

        {/* Rainbow/Gradient Slider Bar */}
        <div className="flex items-center gap-2">
          <div className="h-1.5 rounded-full flex-1 relative bg-gradient-to-r from-blue-500 via-green-500 via-yellow-500 to-red-500 overflow-visible mt-1 mb-1">
            {/* Custom slider thumb indicator */}
            <div 
              className="w-2.5 h-2.5 bg-white rounded-full shadow absolute top-1/2 -translate-y-1/2 border border-zinc-950 transition-all duration-75"
              style={{ left: `calc(${progressPercent}% - 5px)` }}
            />
          </div>
          <div className="bg-zinc-900 border border-zinc-800 text-zinc-200 px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold min-w-[38px] text-center">
            {activeTab === 'cpu' || activeTab === 'mem' ? (progressPercent / 100).toFixed(2) : getTabVal()}
          </div>
        </div>

        {/* Footer info: Status badge and provider */}
        <div className="flex items-center justify-between mt-0.5 pt-2 border-t border-zinc-900 text-[9px]">
          {/* Status badge pill */}
          <div className={cn(
            "flex items-center gap-1 px-2 py-0.5 rounded-full border font-medium",
            data.status === 'Healthy' && "bg-green-500/10 text-green-400 border-green-500/20",
            data.status === 'Degraded' && "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
            data.status === 'Down' && "bg-red-500/10 text-red-400 border-red-500/20"
          )}>
            <span className={cn(
              "w-1 h-1 rounded-full",
              data.status === 'Healthy' && "bg-green-400",
              data.status === 'Degraded' && "bg-yellow-400",
              data.status === 'Down' && "bg-red-400"
            )} />
            <span>{data.status === 'Healthy' ? 'Success' : data.status}</span>
          </div>

          {/* Amazon Web Services provider text logo */}
          <div className="flex flex-col items-end text-amber-500/80">
            <div className="flex items-center font-bold tracking-tight text-white leading-none font-mono text-[8px]">
              aws
            </div>
            {/* Logo smile SVG line */}
            <svg width="18" height="4" viewBox="0 0 22 5" fill="none" className="mt-0.5 text-amber-500">
              <path d="M1 1C7 4.5 15 4.5 21 1M18 0.5L20.5 1.5L19.5 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom Handle */}
      <Handle 
        type="source" 
        position={Position.Bottom} 
        className="w-2.5 h-2.5 bg-zinc-950 border border-zinc-700 hover:bg-primary transition-colors" 
      />
    </div>
  );
});

CustomNode.displayName = 'CustomNode';