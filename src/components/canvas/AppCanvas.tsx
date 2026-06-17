import { useCallback, useEffect } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  Connection,
  Edge,
  Node,
  BackgroundVariant,
  Panel,
  ReactFlowProvider,
  useReactFlow,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useGraph, useAddNode, useDeleteNode, useAddEdge } from '@/hooks/useApi';
import { useAppStore } from '@/store/useAppStore';
import { CustomNode } from './CustomNode';
import { Button } from '../ui/button';
import { Menu, Map, AlertTriangle } from 'lucide-react';
import { ServiceNodeData } from '@/types';

const nodeTypes = {
  serviceNode: CustomNode,
};

const AppCanvasContent = () => {
  const { selectedAppId, setSelectedNodeId, setIsMobilePanelOpen } = useAppStore();
  const { data: graphData, isLoading, isError } = useGraph(selectedAppId);

  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);

  const addNodeMutation = useAddNode();
  const deleteNodeMutation = useDeleteNode();
  const addEdgeMutation = useAddEdge();
  const { fitView } = useReactFlow();

  // Reset node selection if the active application changes
  useEffect(() => {
    setSelectedNodeId(null);
  }, [selectedAppId, setSelectedNodeId]);

  // Global keydown listeners for shortcuts (F = fit view, Esc = close inspector)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeElement = document.activeElement;
      if (
        activeElement &&
        (activeElement.tagName === 'INPUT' ||
          activeElement.tagName === 'TEXTAREA' ||
          activeElement.getAttribute('contenteditable') === 'true')
      ) {
        return;
      }

      if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        fitView();
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        setSelectedNodeId(null);
        setIsMobilePanelOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [fitView, setSelectedNodeId, setIsMobilePanelOpen]);

  // Sync ReactFlow nodes/edges with TanStack Query cache.
  // Keeps local positions and node selections intact when properties change in the inspector.
  useEffect(() => {
    if (graphData) {
      setNodes((currentNodes) => {
        return graphData.nodes.map((serverNode) => {
          const localNode = currentNodes.find((n) => n.id === serverNode.id);
          if (localNode) {
            return {
              ...serverNode,
              position: localNode.position, // Keep drag coordinates
              selected: localNode.selected, // Keep active selection
            };
          }
          return serverNode;
        });
      });
      setEdges(graphData.edges || []);
    } else {
      setNodes([]);
      setEdges([]);
    }
  }, [graphData, setNodes, setEdges]);

  const onConnect = useCallback(
    (params: Connection | Edge) => {
      const edgeId = `e-${params.source}-${params.target}`;
      const newEdge = { ...params, id: edgeId, animated: true } as Edge;
      addEdgeMutation.mutate(newEdge);
    },
    [addEdgeMutation]
  );

  const onSelectionChange = useCallback(
    ({ nodes }: { nodes: Node[] }) => {
      if (nodes.length === 1) {
        setSelectedNodeId(nodes[0].id);
        setIsMobilePanelOpen(true);
      } else {
        setSelectedNodeId(null);
      }
    },
    [setSelectedNodeId, setIsMobilePanelOpen]
  );

  const onNodesDelete = useCallback(
    (deleted: Node[]) => {
      deleted.forEach((node) => {
        deleteNodeMutation.mutate(node.id);
      });
      if (deleted.some(n => n.id === useAppStore.getState().selectedNodeId)) {
        setSelectedNodeId(null);
      }
    },
    [deleteNodeMutation, setSelectedNodeId]
  );

  const handleAddNode = useCallback(() => {
    const id = `node-${Date.now()}`;
    const newNode: Node<ServiceNodeData> = {
      id,
      type: 'serviceNode',
      position: { x: 250, y: 200 },
      data: {
        label: 'New Node',
        status: 'Healthy',
        cpuUsage: 10,
        memoryUsage: 10,
        description: 'Newly created service node',
        type: 'Service',
      },
    };
    addNodeMutation.mutate(newNode);
  }, [addNodeMutation]);

  if (!selectedAppId) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-zinc-600">
        <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
          <Map className="w-6 h-6 text-zinc-500" />
        </div>
        <p className="text-sm">Select an app to view its graph</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-zinc-500">
        <div className="w-8 h-8 border-2 border-zinc-700 border-t-orange-500 rounded-full animate-spin" />
        <p className="text-sm">Loading graph…</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-3">
        <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
          <AlertTriangle className="w-6 h-6 text-red-400" />
        </div>
        <p className="text-sm text-red-400 font-medium">Failed to load graph</p>
        <p className="text-xs text-zinc-600">Toggle the API error button in the top bar to recover</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onSelectionChange={onSelectionChange}
        onNodesDelete={onNodesDelete}
        nodeTypes={nodeTypes}
        fitView
        className="bg-background"
        minZoom={0.2}
        maxZoom={4}
        defaultEdgeOptions={{ type: 'smoothstep' }}
        deleteKeyCode={['Backspace', 'Delete']}
      >
        <Background variant={BackgroundVariant.Dots} gap={24} size={2} color="currentColor" className="opacity-20" />
        <Controls />
        <MiniMap zoomable pannable className="bg-card border border-border" maskColor="rgba(0,0,0,0.1)" />
        
        <Panel position="top-left" className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="shadow-sm bg-card border-border hover:bg-accent text-xs"
            onClick={() => fitView()}
          >
            Fit View
          </Button>
          <Button 
            variant="default" 
            size="sm" 
            className="shadow-sm text-xs bg-primary text-primary-foreground hover:bg-primary/95"
            onClick={handleAddNode}
          >
            + Add Node
          </Button>
        </Panel>

        <Panel position="top-right" className="sm:hidden">
          <Button 
            variant="secondary" 
            size="icon" 
            className="shadow-md"
            onClick={() => setIsMobilePanelOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </Button>
        </Panel>
      </ReactFlow>
    </div>
  );
};

export const AppCanvas = () => {
  return (
    <ReactFlowProvider>
      <AppCanvasContent />
    </ReactFlowProvider>
  );
};