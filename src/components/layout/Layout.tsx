import { TopBar } from './TopBar';
import { LeftRail } from './LeftRail';
import { RightPanel } from './RightPanel';
import { AppCanvas } from '../canvas/AppCanvas';
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { useAppStore } from '@/store/useAppStore';

export const Layout = () => {
  const { isMobilePanelOpen, setIsMobilePanelOpen } = useAppStore();

  return (
    <div className="flex flex-col h-screen w-full bg-background overflow-hidden">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        <LeftRail />
        
        {/* Main Canvas Area */}
        <main className="flex-1 relative h-full">
          <AppCanvas />
        </main>

        {/* Desktop Right Panel */}
        <div className="hidden sm:block h-full z-10">
          <RightPanel />
        </div>

        {/* Mobile Right Panel (Drawer) */}
        <Sheet open={isMobilePanelOpen} onOpenChange={setIsMobilePanelOpen}>
          <SheetContent side="right" className="p-0 w-80 sm:hidden flex flex-col">
            <SheetTitle className="sr-only">Inspector Panel</SheetTitle>
            <RightPanel />
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
};