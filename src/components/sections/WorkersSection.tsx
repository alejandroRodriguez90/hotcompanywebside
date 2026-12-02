import React from 'react';
import { WORKERS_SECTION_CONTENT } from '../../lib/constants';
import { RoleShowcaseSection } from './RoleShowcaseSection';

export const WorkersSection: React.FC = () => (
  <RoleShowcaseSection content={WORKERS_SECTION_CONTENT} variant="worker" />
);
