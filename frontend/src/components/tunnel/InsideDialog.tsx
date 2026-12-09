import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import type { TunnelCard } from "../../content/tunnel";
import Icon from "../Icons";

/* The detail panel behind "Step inside", shared by the tunnel and the phone
   stack so both say exactly the same things. */

function InsideBody({ card }: { card: TunnelCard }) {
  const { inside } = card;
  return (
    <>
      <h2 id="tn-dialog-title" className="tn-dialog-title">
        {card.name}
      </h2>
      <p className="tn-dialog-sub">{inside.sub}</p>

      {inside.paragraphs?.map((p) => (
        <p key={p} className="tn-dialog-text">
          {p}
        </p>
      ))}

      {inside.points && (
        <ul className="tn-dialog-points">
          {inside.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}

      {inside.groups?.map((g) => (
        <section key={g.title} className="tn-dialog-group">
          <h3>{g.title}</h3>
          <ul className="tn-dialog-points">
            {g.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
      ))}

      {inside.flow && <p className="tn-dialog-flow mono">{inside.flow}</p>}

      {inside.facts && (
        <dl className="tn-dialog-facts">
          {inside.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {inside.chips && (
        <ul className="chips" aria-label="Tools">
          {inside.chips.map((c) => (
            <li className="chip" key={c}>
              {c}
            </li>
          ))}
        </ul>
      )}

      {inside.links && inside.links.length > 0 && (
        <div className="tn-dialog-links">
          {inside.links.map((l) =>
            l.internal ? (
              <Link key={l.label} to={l.href} className="btn btn-ghost">
                {l.label}
                <Icon name="arrow-right" size={14} />
              </Link>
            ) : (
              <a key={l.label} href={l.href} className="btn btn-ghost">
                {l.label}
                <Icon name="arrow-up-right" size={14} />
              </a>
            ),
          )}
        </div>
      )}
    </>
  );
}

/* A native dialog: it traps focus, closes on Escape and returns focus to the
   button that opened it, with no code of ours. */
export default function InsideDialog({
  card,
  open,
  onClose,
}: {
  card: TunnelCard;
  open: boolean;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="tn-dialog"
      aria-labelledby="tn-dialog-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="tn-dialog-panel">
        <button type="button" className="tn-dialog-close" aria-label="Close" onClick={onClose}>
          <Icon name="close" size={16} />
        </button>
        <InsideBody card={card} />
      </div>
    </dialog>
  );
}
