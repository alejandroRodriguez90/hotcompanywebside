import React from 'react';
import { HOTELS_SECTION_CONTENT } from '../../lib/constants';
import { RoleShowcaseSection } from './RoleShowcaseSection';

export const HotelsSection: React.FC = () => (
  <RoleShowcaseSection content={HOTELS_SECTION_CONTENT} variant="hotel" inverted />
);
