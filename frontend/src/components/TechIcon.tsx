import {
  Cloud,
  Database,
  GitBranch,
  Layers,
  Server,
  Terminal,
  Code2,
} from 'lucide-react';
import type { CourseCategory } from '../data/siteContent';

interface TechIconProps {
  iconKey: CourseCategory['iconKey'];
  className?: string;
}

export function TechIcon({ iconKey, className = 'w-6 h-6' }: TechIconProps) {
  switch (iconKey) {
    case 'aws':
      return <Cloud className={className} aria-hidden="true" />;
    case 'devops':
      return <GitBranch className={className} aria-hidden="true" />;
    case 'azure':
      return <Server className={className} aria-hidden="true" />;
    case 'java':
      return <Code2 className={className} aria-hidden="true" />;
    case 'python':
      return <Terminal className={className} aria-hidden="true" />;
    case 'fullstack':
      return <Layers className={className} aria-hidden="true" />;
    case 'abap':
      return <Database className={className} aria-hidden="true" />;
  }
}
