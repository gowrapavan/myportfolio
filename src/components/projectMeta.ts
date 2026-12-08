import type { ProjectStatus } from '../data/projects';

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  live: 'Live',
  'in-development': 'In development',
  prototype: 'Earlier iteration',
  archived: 'Archived',
};
