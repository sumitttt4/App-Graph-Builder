import { cn } from '@/lib/utils';

export const LeftRail = () => {
  return (
    <div className="w-14 border-r border-zinc-800 bg-black flex flex-col items-center py-4 gap-4 shrink-0 hidden sm:flex">
      {/* GitHub Logo */}
      <NavItem 
        href="https://github.com/sumitttt4/App-Graph-Builder"
        icon={
          <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
          </svg>
        } 
      />

      {/* Postgres Elephant */}
      <NavItem 
        icon={
          <svg viewBox="0 0 64 64" fill="none" className="w-6 h-6">
            <path d="M12 36c0-12 10-20 20-20s20 8 20 20-10 16-20 16-20-4-20-16z" fill="currentColor" fillOpacity="0.1" stroke="#3b82f6" strokeWidth="3.5" />
            <path d="M22 36c0-6 4-10 10-10s10 4 10 10" stroke="#3b82f6" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="27" cy="33" r="2" fill="#3b82f6" />
            <circle cx="37" cy="33" r="2" fill="#3b82f6" />
          </svg>
        } 
      />

      {/* Redis Block */}
      <NavItem 
        active
        icon={
          <svg viewBox="0 0 64 64" fill="none" className="w-5.5 h-5.5">
            <path d="M16 20l16-8 16 8-16 8-16-8z" fill="currentColor" fillOpacity="0.2" stroke="#ef4444" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M16 20v14l16 8V28l-16-8z" fill="currentColor" fillOpacity="0.1" stroke="#ef4444" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M48 20v14L32 42V28l16-8z" fill="currentColor" fillOpacity="0.15" stroke="#ef4444" strokeWidth="3.5" strokeLinejoin="round" />
          </svg>
        } 
      />

      {/* MongoDB Leaf */}
      <NavItem 
        icon={
          <svg viewBox="0 0 64 64" fill="none" className="w-5.5 h-5.5">
            <path d="M32 8C20 24 20 44 32 56C44 44 44 24 32 8Z" fill="currentColor" fillOpacity="0.1" stroke="#10b981" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M32 8V56" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        } 
      />

      {/* Standard DB stack */}
      <NavItem 
        icon={
          <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-zinc-400">
            <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
            <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"></path>
          </svg>
        } 
      />

      {/* ReactFlow connections tree icon */}
      <div className="mt-auto">
        <NavItem 
          icon={
            <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-zinc-400">
              <circle cx="18" cy="5" r="3"></circle>
              <circle cx="6" cy="12" r="3"></circle>
              <circle cx="18" cy="19" r="3"></circle>
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
            </svg>
          } 
        />
      </div>
    </div>
  );
};

const NavItem = ({ icon, active, href }: { icon: React.ReactNode; active?: boolean; href?: string }) => {
  const className = cn(
    "w-10 h-10 rounded-lg flex items-center justify-center text-zinc-500 hover:bg-zinc-900 transition-colors",
    active && "bg-zinc-900 text-white border border-zinc-800"
  );

  if (href) {
    return (
      <a 
        href={href} 
        target="_blank" 
        rel="noopener noreferrer" 
        className={className}
      >
        {icon}
      </a>
    );
  }

  return (
    <button className={className}>
      {icon}
    </button>
  );
};