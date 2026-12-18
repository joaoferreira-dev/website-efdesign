interface AmbientStageProps {
  activeSection: string;
  isLightTheme: boolean;
}

export function AmbientStage({ activeSection, isLightTheme }: AmbientStageProps) {
  return (
    <div
      className={`ambient-stage ${isLightTheme ? 'ambient-stage--hidden' : ''}`}
      data-chapter={activeSection}
      aria-hidden="true"
    >
      <div className="ambient-glow" />
    </div>
  );
}
