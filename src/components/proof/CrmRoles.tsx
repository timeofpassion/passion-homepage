"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import styles from "./Proof.module.css";

type Role = { name: string; features: { title: string; description: string }[] };

export default function CrmRoles({ roles }: { roles: Role[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % roles.length;
    else if (event.key === "ArrowLeft") next = (index + roles.length - 1) % roles.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = roles.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    buttons.current[next]?.focus();
  }

  return (
    <section className={styles.section}>
      <h2>누가 쓰나</h2>
      <div className={styles.tabs} role="tablist" aria-label="누가 쓰나">
        {roles.map((role, index) => (
          <button key={role.name} type="button" role="tab" id={`${id}-tab-${index}`} aria-controls={`${id}-panel-${index}`} aria-selected={active === index} tabIndex={active === index ? 0 : -1} ref={(node) => { buttons.current[index] = node; }} onClick={() => setActive(index)} onKeyDown={(event) => move(event, index)}>{role.name}</button>
        ))}
      </div>
      {roles.map((role, index) => (
        <div key={role.name} role="tabpanel" id={`${id}-panel-${index}`} aria-labelledby={`${id}-tab-${index}`} hidden={active !== index} tabIndex={0}>
          <ul className={styles.roles}>{role.features.map(({ title, description }) => (
            <li key={title}><h3>{title}</h3><p>{description}</p></li>
          ))}</ul>
        </div>
      ))}
    </section>
  );
}
