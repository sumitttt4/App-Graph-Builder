import { Node, Edge } from '@xyflow/react';

export type NodeStatus = 'Healthy' | 'Degraded' | 'Down';

export type ServiceNodeData = {
  label: string;
  status: NodeStatus;
  cpuUsage: number; // 0-100
  memoryUsage: number; // 0-100
  description?: string;
  type: 'Service' | 'Database';
  [key: string]: unknown; // Allow extending node data internally
};

export type App = {
  id: string;
  name: string;
};

export type GraphData = {
  nodes: Node<ServiceNodeData>[];
  edges: Edge[];
};