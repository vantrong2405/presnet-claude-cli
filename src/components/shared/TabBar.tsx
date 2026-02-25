import {
  MdClose as Close,
  MdDescription as Description,
  MdSettings as Settings,
} from 'react-icons/md';
import type { Tab } from '@/types/presentation.types';

interface TabBarProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (id: string) => void;
  onTabClose?: (id: string) => void;
}

export function TabBar({ tabs, activeTab, onTabChange, onTabClose }: TabBarProps) {
  const getIcon = (name: string) => {
    if (name.includes('config')) return Settings;
    return Description;
  };

  return (
    <div className="h-10 bg-[#1a1311] flex items-center overflow-x-auto overflow-y-hidden">
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        const Icon = getIcon(tab.name);

        return (
          <div
            key={tab.id}
            className={`h-full px-3 flex items-center border-r border-zinc-800 cursor-pointer transition-colors whitespace-nowrap ${
              isActive
                ? 'bg-background-dark border-t-2 border-primary text-white'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
            onClick={() => onTabChange(tab.id)}
          >
            <Icon className="mr-2" size={14} />
            <span className="text-xs">{tab.name}</span>
            {onTabClose && (
              <Close
                className="ml-3 text-zinc-600 hover:text-zinc-400"
                size={12}
                onClick={(e) => {
                  e.stopPropagation();
                  onTabClose(tab.id);
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
