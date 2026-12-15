type Note = {
  text: string;
  place: "top" | "right" | "bottom" | "left" | "upper-left" | "lower-right";
};

export function Orbit({
  core,
  caption,
  notes = [],
}: {
  core?: React.ReactNode;
  caption?: string;
  notes?: Note[];
}) {
  return (
    <figure className="rx-orbit">
      <div className="rx-orbit-stage">
        <span className="rx-ring rx-ring-a" />
        <span className="rx-ring rx-ring-b" />
        <span className="rx-ring rx-ring-c" />
        {core ? <div className="rx-orbit-core">{core}</div> : null}
        {notes.map((note) => (
          <span key={note.text} className={`rx-note rx-note-${note.place}`}>
            {note.text}
          </span>
        ))}
      </div>
      {caption ? <figcaption className="rx-orbit-caption">{caption}</figcaption> : null}
    </figure>
  );
}

export function FounderMark() {
  return (
    <figure className="rx-founder-mark">
      <div className="rx-founder-art" aria-hidden="true">
        <span className="rx-halo" />
        <span className="rx-shoulders" />
      </div>
      <figcaption>A note from Dr. Helene</figcaption>
    </figure>
  );
}
