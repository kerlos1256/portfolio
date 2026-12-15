import { Reveal } from "./reveal";

interface Props {
  index: string;
  label: string;
  title: string;
  lead?: string;
  count?: number;
}

export function SectionHead({ index, label, title, lead, count }: Props) {
  return (
    <div className="section-head">
      <div className="chapter-label t-mono">
        <span className="num">({index})</span>
        <span>{label}</span>
      </div>
      <Reveal>
        {lead && <p className="t-lead section-lead">{lead}</p>}
        <div className="section-title-row">
          <h2 className="t-section">{title}</h2>
          {count !== undefined && (
            <span className="count-ring" aria-label={`${count} items`}>
              {count}
            </span>
          )}
        </div>
      </Reveal>
    </div>
  );
}
