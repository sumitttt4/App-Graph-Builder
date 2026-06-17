import { create } from 'zustand';

type AppState = {
  selectedAppId: string | null;
  selectedNodeId: string | null;
  isMobilePanelOpen: boolean;
  activeInspectorTab: 'config' | 'runtime';
  
  setSelectedAppId: (id: string | null) => void;
  setSelectedNodeId: (id: string | null) => void;
  setIsMobilePanelOpen: (isOpen: boolean) => void;
  setActiveInspectorTab: (tab: 'config' | 'runtime') => void;
};

export const useAppStore = create<AppState>((set) => ({
  selectedAppId: 'app-1', // Default to first app
  selectedNodeId: null,
  isMobilePanelOpen: false,
  activeInspectorTab: 'config',

  setSelectedAppId: (id) => set({ selectedAppId: id, selectedNodeId: null }), // Reset node on app change
  setSelectedNodeId: (id) => set({ selectedNodeId: id }),
  setIsMobilePanelOpen: (isOpen) => set({ isMobilePanelOpen: isOpen }),
  setActiveInspectorTab: (tab) => set({ activeInspectorTab: tab }),
}));