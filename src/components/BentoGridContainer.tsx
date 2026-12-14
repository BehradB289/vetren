import type { ReactNode } from 'react';
import type { BentoSpan, ProjectItem } from '../types/project';
import { getBentoSpanClass } from '../utils/projects';

interface BentoSlotProps {
  span: BentoSpan;
  children: ReactNode;
  className?: string;
}

/**
 * Modular Bento Grid cell wrapper supporting 1x1, 2x1, 1x2, and 2x2 spans
 * for individually crafted project cards injected in upcoming steps.
 */
export function BentoSlot({ span, children, className = '' }: BentoSlotProps) {
  return (
    <div className={`${getBentoSpanClass(span)} ${className}`.trim()}>
      {children}
    </div>
  );
}

interface BentoGridContainerProps {
  projects: readonly ProjectItem[];
  ariaLabel: string;
  onSelectProject: (project: ProjectItem) => void;
  renderProject?: (
    project: ProjectItem,
    onOpen: (project: ProjectItem) => void,
  ) => ReactNode;
  children?: ReactNode;
}

export function BentoGridContainer({
  projects,
  ariaLabel,
  onSelectProject,
  renderProject,
  children,
}: BentoGridContainerProps) {
  return (
    <section
      aria-label={ariaLabel}
      className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8"
    >
      <div
        data-testid="bento-grid-container"
        className="grid min-h-[360px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 auto-rows-auto lg:auto-rows-[235px] [grid-auto-flow:dense]"
      >
        {/* Project cards will be injected here one by one */}
        {projects.map((project) => {
          const content = project.renderCard
            ? project.renderCard(onSelectProject)
            : renderProject
              ? renderProject(project, onSelectProject)
              : null;

          if (!content) {
            return null;
          }

          return (
            <BentoSlot key={project.id} span={project.span}>
              {content}
            </BentoSlot>
          );
        })}
        {children}
      </div>
    </section>
  );
}
