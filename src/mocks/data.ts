import { App, GraphData } from '../types';

export const mockApps: App[] = [
  { id: 'app-1', name: 'E-Commerce Platform' },
  { id: 'app-2', name: 'Internal Dashboard' },
  { id: 'app-3', name: 'Data Pipeline' },
];

export const mockGraphs: Record<string, GraphData> = {
  'app-1': {
    nodes: [
      {
        id: 'node-1',
        type: 'serviceNode',
        position: { x: 100, y: 100 },
        data: {
          label: 'Web Frontend',
          status: 'Healthy',
          cpuUsage: 45,
          memoryUsage: 60,
          description: 'Next.js storefront',
          type: 'Service',
        },
      },
      {
        id: 'node-2',
        type: 'serviceNode',
        position: { x: 400, y: 100 },
        data: {
          label: 'Auth Service',
          status: 'Degraded',
          cpuUsage: 80,
          memoryUsage: 90,
          description: 'Handles login & JWT',
          type: 'Service',
        },
      },
      {
        id: 'node-3',
        type: 'serviceNode',
        position: { x: 250, y: 300 },
        data: {
          label: 'Main Database',
          status: 'Healthy',
          cpuUsage: 20,
          memoryUsage: 40,
          description: 'PostgreSQL instance',
          type: 'Database',
        },
      },
    ],
    edges: [
      { id: 'e1-2', source: 'node-1', target: 'node-2', animated: true },
      { id: 'e1-3', source: 'node-1', target: 'node-3' },
      { id: 'e2-3', source: 'node-2', target: 'node-3' },
    ],
  },
  'app-2': {
    nodes: [
      {
        id: 'node-a',
        type: 'serviceNode',
        position: { x: 200, y: 150 },
        data: {
          label: 'Admin API',
          status: 'Healthy',
          cpuUsage: 10,
          memoryUsage: 30,
          description: 'Internal CRUD',
          type: 'Service',
        },
      },
      {
        id: 'node-b',
        type: 'serviceNode',
        position: { x: 200, y: 350 },
        data: {
          label: 'Redis Cache',
          status: 'Down',
          cpuUsage: 0,
          memoryUsage: 0,
          description: 'Session cache',
          type: 'Database',
        },
      },
    ],
    edges: [
      { id: 'ea-b', source: 'node-a', target: 'node-b' },
    ],
  },
  'app-3': {
    nodes: [
      {
        id: 'node-x',
        type: 'serviceNode',
        position: { x: 150, y: 150 },
        data: {
          label: 'Ingestion Service',
          status: 'Healthy',
          cpuUsage: 65,
          memoryUsage: 50,
          type: 'Service',
        },
      },
      {
        id: 'node-y',
        type: 'serviceNode',
        position: { x: 450, y: 150 },
        data: {
          label: 'Processing Worker',
          status: 'Healthy',
          cpuUsage: 95,
          memoryUsage: 85,
          type: 'Service',
        },
      },
      {
        id: 'node-z',
        type: 'serviceNode',
        position: { x: 300, y: 300 },
        data: {
          label: 'Data Warehouse',
          status: 'Healthy',
          cpuUsage: 30,
          memoryUsage: 70,
          type: 'Database',
        },
      },
    ],
    edges: [
      { id: 'ex-y', source: 'node-x', target: 'node-y', animated: true },
      { id: 'ey-z', source: 'node-y', target: 'node-z' },
    ],
  }
};