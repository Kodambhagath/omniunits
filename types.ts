
// Add React import to fix "Cannot find namespace 'React'" for React.FC
import React from 'react';

export type ToolCategory = 'Text' | 'Security' | 'Developer' | 'Utility' | 'Visual';

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  icon: string;
  component: React.FC;
}