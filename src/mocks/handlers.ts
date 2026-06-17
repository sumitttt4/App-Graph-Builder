import { http, HttpResponse, delay } from 'msw';
import { mockApps, mockGraphs } from './data';

export const handlers = [
  http.get('/api/apps', async () => {
    await delay(500); // Simulate network latency
    return HttpResponse.json(mockApps);
  }),

  http.get('/api/apps/:appId/graph', async ({ params }) => {
    await delay(800);
    const { appId } = params;
    
    const graph = mockGraphs[appId as string];
    if (graph) {
      return HttpResponse.json(graph);
    }
    return new HttpResponse(null, { status: 404, statusText: 'Not Found' });
  }),
];