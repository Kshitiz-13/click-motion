import type { Icon } from "@tabler/icons-react";
import type { EffectItem } from "./effect-catalog";
import type { IconItem } from "./icon-catalog";

const ButtonIcon = ({ icon: Icon }: { icon: Icon }) => <Icon size={18} stroke={1.75} aria-hidden />;

export function EffectCell({ item: { fx, name, use, label, icon, kind = "plain" } }: { item: EffectItem }) {
  const iconLast = fx === "launch";
  return (
    <li className="cell">
      <div className="stage">
        <button type="button" className={`btn ${kind}`} data-fx={fx}>
          {icon && !iconLast && <ButtonIcon icon={icon} />}
          {label}
          {icon && iconLast && <ButtonIcon icon={icon} />}
        </button>
      </div>
      <h3>{name}</h3>
      <p>{use}</p>
      <code>data-fx="{fx}"</code>
    </li>
  );
}

export function IconCell({ item: { fx, label, icon } }: { item: IconItem }) {
  return (
    <li className="cell small">
      <div className="stage">
        <button type="button" className="btn plain" data-fx={fx}>
          <ButtonIcon icon={icon} />
          {label}
        </button>
      </div>
      <code>data-fx="{fx}"</code>
    </li>
  );
}
