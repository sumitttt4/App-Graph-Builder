import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { App, GraphData, ServiceNodeData } from '../types';
import { useAppStore } from '../store/useAppStore';
import { Node, Edge } from '@xyflow/react';

// Get all applications
export const useApps = () => {
  return useQuery<App[]>({
    queryKey: ['apps'],
    queryFn: async () => {
      // Simulate network error if the toggle in top bar is activated
      if (typeof window !== 'undefined' && window.sessionStorage.getItem('mock_api_error') === 'true') {
        throw new Error('Simulated API Error');
      }
      const res = await fetch('/api/apps');
      if (!res.ok) throw new Error('Failed to fetch apps');
      return res.json();
    },
  });
};

// Get the graph structure for a specific app
export const useGraph = (appId: string | null) => {
  return useQuery<GraphData>({
    queryKey: ['graph', appId],
    queryFn: async () => {
      if (!appId) throw new Error('No app selected');
      
      // Simulate network error if the toggle is activated
      if (typeof window !== 'undefined' && window.sessionStorage.getItem('mock_api_error') === 'true') {
        throw new Error('Simulated API Error');
      }
      const res = await fetch(`/api/apps/${appId}/graph`);
      if (!res.ok) throw new Error('Failed to fetch graph');
      return res.json();
    },
    enabled: !!appId,
  });
};

// Optimistically update a node's CPU, Memory, labels etc. in the local cache
export const useUpdateNodeData = () => {
  const queryClient = useQueryClient();
  const selectedAppId = useAppStore((state) => state.selectedAppId);

  return useMutation({
    mutationFn: async ({ nodeId, newData }: { nodeId: string; newData: Record<string, unknown> }) => {
      return { nodeId, newData };
    },
    onMutate: async ({ nodeId, newData }) => {
      if (!selectedAppId) return;

      // Cancel outgoing refetches so they don't overwrite our optimistic update
      await queryClient.cancelQueries({ queryKey: ['graph', selectedAppId] });
      const previousGraph = queryClient.getQueryData<GraphData>(['graph', selectedAppId]);

      // Optimistically update cache
      queryClient.setQueryData<GraphData>(['graph', selectedAppId], (old) => {
        if (!old) return old;
        return {
          ...old,
          nodes: old.nodes.map((node) => 
            node.id === nodeId ? { ...node, data: { ...node.data, ...newData } } : node
          ),
        };
      });

      return { previousGraph };
    },
    onError: (_err, _variables, context) => {
      // Roll back to the original cache snapshot if mutation fails
      if (context?.previousGraph && selectedAppId) {
        queryClient.setQueryData(['graph', selectedAppId], context.previousGraph);
      }
    },
  });
};

// Optimistically append a new node to the active graph
export const useAddNode = () => {
  const queryClient = useQueryClient();
  const selectedAppId = useAppStore((state) => state.selectedAppId);

  return useMutation({
    mutationFn: async (newNode: Node<ServiceNodeData>) => newNode,
    onMutate: async (newNode) => {
      if (!selectedAppId) return;

      await queryClient.cancelQueries({ queryKey: ['graph', selectedAppId] });
      const previousGraph = queryClient.getQueryData<GraphData>(['graph', selectedAppId]);

      queryClient.setQueryData<GraphData>(['graph', selectedAppId], (old) => {
        if (!old) return old;
        return {
          ...old,
          nodes: [...old.nodes, newNode],
        };
      });

      return { previousGraph };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousGraph && selectedAppId) {
        queryClient.setQueryData(['graph', selectedAppId], context.previousGraph);
      }
    },
  });
};

// Optimistically delete a node and its connections from local cache
export const useDeleteNode = () => {
  const queryClient = useQueryClient();
  const selectedAppId = useAppStore((state) => state.selectedAppId);

  return useMutation({
    mutationFn: async (nodeId: string) => nodeId,
    onMutate: async (nodeId) => {
      if (!selectedAppId) return;

      await queryClient.cancelQueries({ queryKey: ['graph', selectedAppId] });
      const previousGraph = queryClient.getQueryData<GraphData>(['graph', selectedAppId]);

      queryClient.setQueryData<GraphData>(['graph', selectedAppId], (old) => {
        if (!old) return old;
        return {
          ...old,
          nodes: old.nodes.filter((n) => n.id !== nodeId),
          edges: old.edges.filter((e) => e.source !== nodeId && e.target !== nodeId),
        };
      });

      return { previousGraph };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousGraph && selectedAppId) {
        queryClient.setQueryData(['graph', selectedAppId], context.previousGraph);
      }
    },
  });
};

// Optimistically connect two nodes together
export const useAddEdge = () => {
  const queryClient = useQueryClient();
  const selectedAppId = useAppStore((state) => state.selectedAppId);

  return useMutation({
    mutationFn: async (edge: Edge) => edge,
    onMutate: async (newEdge) => {
      if (!selectedAppId) return;

      await queryClient.cancelQueries({ queryKey: ['graph', selectedAppId] });
      const previousGraph = queryClient.getQueryData<GraphData>(['graph', selectedAppId]);

      queryClient.setQueryData<GraphData>(['graph', selectedAppId], (old) => {
        if (!old) return old;
        return {
          ...old,
          edges: [...old.edges, newEdge],
        };
      });

      return { previousGraph };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousGraph && selectedAppId) {
        queryClient.setQueryData(['graph', selectedAppId], context.previousGraph);
      }
    },
  });
};