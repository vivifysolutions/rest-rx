"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

export type MultiSelectOption = { value: string; label: string };

type Props = {
  options: readonly MultiSelectOption[];
  /** Selected values. Kept in option order, never duplicated. */
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  /** id of the element describing the field (e.g. a validation message). */
  describedBy?: string;
  labelledBy?: string;
};

/**
 * Select-style input that allows several values: selected values show as
 * removable tags in the box, and the dropdown lists every option with a checkbox.
 */
export function MultiSelect({
  options,
  value,
  onChange,
  placeholder = "Select…",
  disabled = false,
  invalid = false,
  describedBy,
  labelledBy,
}: Props) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const selected = options.filter((option) => value.includes(option.value));

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  useEffect(() => {
    if (disabled) setOpen(false);
  }, [disabled]);

  const toggle = (optionValue: string) => {
    const next = value.includes(optionValue)
      ? value.filter((v) => v !== optionValue)
      : [...value, optionValue];
    // Option order, so the result doesn't depend on click order.
    onChange(options.map((o) => o.value).filter((v) => next.includes(v)));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (!open) setOpen(true);
        else setActiveIndex((i) => Math.min(i + 1, options.length - 1));
        break;
      case "ArrowUp":
        event.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (!open) setOpen(true);
        else if (options[activeIndex]) toggle(options[activeIndex].value);
        break;
      case "Escape":
        if (open) {
          event.preventDefault();
          event.stopPropagation();
          setOpen(false);
        }
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  };

  return (
    <div ref={rootRef} className="admin-multiselect">
      <div
        role="combobox"
        tabIndex={disabled ? -1 : 0}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        aria-disabled={disabled || undefined}
        aria-activedescendant={open ? `${listId}-${activeIndex}` : undefined}
        className={`admin-multiselect-control${invalid ? " is-invalid" : ""}${disabled ? " is-disabled" : ""}`}
        onClick={() => !disabled && setOpen((o) => !o)}
        onKeyDown={onKeyDown}
      >
        {selected.length === 0 ? (
          <span className="admin-multiselect-placeholder">{placeholder}</span>
        ) : (
          selected.map((option) => (
            <span key={option.value} className="admin-multiselect-tag">
              {option.label}
              <button
                type="button"
                tabIndex={-1}
                aria-label={`Remove ${option.label}`}
                disabled={disabled}
                onClick={(event) => {
                  event.stopPropagation();
                  toggle(option.value);
                }}
              >
                ×
              </button>
            </span>
          ))
        )}
      </div>
      {open ? (
        <ul id={listId} role="listbox" aria-multiselectable="true" className="admin-multiselect-menu">
          {options.map((option, index) => {
            const isSelected = value.includes(option.value);
            return (
              <li
                key={option.value}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={isSelected}
                className={`admin-multiselect-option${index === activeIndex ? " is-active" : ""}`}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => toggle(option.value)}
              >
                <input type="checkbox" checked={isSelected} readOnly tabIndex={-1} aria-hidden="true" />
                {option.label}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
