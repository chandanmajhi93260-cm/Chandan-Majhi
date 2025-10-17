
import React from 'react';
import { ProjectSection } from '../types';
import SectionCard from './SectionCard';

interface ProjectPlanDisplayProps {
  sections: ProjectSection[];
}

const ProjectPlanDisplay: React.FC<ProjectPlanDisplayProps> = ({ sections }) => {
  return (
    <div className="space-y-6">
      {sections.map((section, index) => (
        <SectionCard key={index} title={section.title} content={section.content} />
      ))}
    </div>
  );
};

export default ProjectPlanDisplay;
