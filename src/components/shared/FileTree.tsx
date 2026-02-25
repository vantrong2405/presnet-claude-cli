import {
  MdFolder as Folder,
  MdFolderOpen as FolderOpen,
  MdDescription as Description,
  MdChevronRight as ChevronRight,
  MdExpandMore as ExpandMore,
} from 'react-icons/md';
import type { FileNode } from '@/types/presentation.types';

interface FileTreeProps {
  nodes: FileNode[];
  selectedPath: string;
  onFileSelect: (path: string) => void;
  onFolderToggle: (id: string) => void;
  className?: string;
}

interface FileTreeNodeProps {
  node: FileNode;
  level: number;
  selectedPath: string;
  onFileSelect: (path: string) => void;
  onFolderToggle: (id: string) => void;
}

function FileTreeNode({
  node,
  level,
  selectedPath,
  onFileSelect,
  onFolderToggle,
}: FileTreeNodeProps) {
  const hasChildren = node.children && node.children.length > 0;
  const isFolder = node.type === 'folder';
  const isSelected = selectedPath === node.path;

  const handleClick = () => {
    if (isFolder) {
      onFolderToggle(node.id);
    } else {
      onFileSelect(node.path);
    }
  };

  const getIcon = () => {
    if (isFolder) {
      return node.isExpanded ? (
        <FolderOpen className="text-zinc-400" size={16} />
      ) : (
        <Folder className="text-zinc-500" size={16} />
      );
    }
    return (
      <Description
        className={isSelected ? 'text-primary' : 'text-zinc-400'}
        size={14}
      />
    );
  };

  const getChevron = () => {
    if (!isFolder) return null;
    return node.isExpanded ? (
      <ExpandMore className="text-zinc-500" size={14} />
    ) : (
      <ChevronRight className="text-zinc-600" size={14} />
    );
  };

  return (
    <div>
      <div
        className={`flex items-center gap-2 py-1 px-2 cursor-pointer rounded transition-colors relative ${
          isSelected
            ? 'bg-primary/20 border-l-2 border-primary'
            : 'hover:bg-white/5'
        }`}
        style={{ paddingLeft: `${level * 28 + 8}px` }}
        onClick={handleClick}
      >
        {/* Guide line for nested items */}
        {level > 0 && (
          <div
            className="absolute left-0 top-0 bottom-0 w-px bg-zinc-700/50"
            style={{ left: `${level * 28 + 14}px` }}
          />
        )}
        {getChevron()}
        {getIcon()}
        <span
          className={`text-xs ${isSelected ? 'text-white font-medium' : isFolder ? 'text-zinc-300 font-semibold' : 'text-zinc-400'}`}
        >
          {node.name}
        </span>
      </div>
      {isFolder && node.isExpanded && hasChildren && (
        <div>
          {node.children!.map((child) => (
            <FileTreeNode
              key={child.id}
              node={child}
              level={level + 1}
              selectedPath={selectedPath}
              onFileSelect={onFileSelect}
              onFolderToggle={onFolderToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function FileTree({
  nodes,
  selectedPath,
  onFileSelect,
  onFolderToggle,
  className = '',
}: FileTreeProps) {
  return (
    <div className={`flex flex-col ${className}`}>
      <div className="flex-1 overflow-y-auto px-2 py-2">
        {nodes.map((node) => (
          <FileTreeNode
            key={node.id}
            node={node}
            level={0}
            selectedPath={selectedPath}
            onFileSelect={onFileSelect}
            onFolderToggle={onFolderToggle}
          />
        ))}
      </div>
    </div>
  );
}
