"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

type SearchOption = {
  label: string;
  value: string;
};

type SearchableSelectProps = {
  id: string;
  name: string;
  options: SearchOption[];
  value: string;
  resetKey: number;
  placeholder: string;
  noResultsMessage: string;
  onChange: (value: string) => void;
};

export default function SearchableSelect({
  id,
  name,
  options,
  value,
  resetKey,
  placeholder,
  noResultsMessage,
  onChange,
}: SearchableSelectProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = `${id}-options`;
  const selectedOption = options.find((option) => option.value === value);
  const filteredOptions = options.filter((option) =>
    option.label.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()),
  );
  const activeOption = filteredOptions[activeIndex];

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !rootRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  useEffect(() => {
    setQuery("");
    setIsOpen(false);
    setActiveIndex(-1);
  }, [resetKey]);

  function chooseOption(option: SearchOption) {
    setQuery(option.label);
    setIsOpen(false);
    setActiveIndex(-1);
    onChange(option.value);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((current) =>
        Math.min(current + 1, filteredOptions.length - 1),
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((current) => Math.max(current - 1, 0));
    } else if (
      event.key === "Enter" &&
      isOpen &&
      activeOption
    ) {
      event.preventDefault();
      chooseOption(activeOption);
    } else if (event.key === "Escape") {
      setIsOpen(false);
      setActiveIndex(-1);
    }
  }

  return (
    <div className="searchable-select" ref={rootRef}>
      <input
        aria-activedescendant={
          isOpen && activeOption
            ? `${listId}-${activeOption.value}`
            : undefined
        }
        aria-autocomplete="list"
        aria-controls={listId}
        aria-expanded={isOpen}
        autoComplete="off"
        id={id}
        onChange={(event) => {
          setQuery(event.currentTarget.value);
          setIsOpen(true);
          setActiveIndex(-1);
          if (value) onChange("");
        }}
        onFocus={(event) => {
          event.currentTarget.select();
          setIsOpen(true);
        }}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        role="combobox"
        required
        type="text"
        value={query || selectedOption?.label || ""}
      />
      <input name={name} type="hidden" value={value} />
      {isOpen && (
        <div className="searchable-select-menu" id={listId} role="listbox">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option, index) => (
              <div
                aria-selected={option.value === value}
                className={`searchable-select-option${index === activeIndex ? " is-active" : ""}`}
                id={`${listId}-${option.value}`}
                key={option.value}
                onClick={() => chooseOption(option)}
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => setActiveIndex(index)}
                role="option"
              >
                {option.label}
              </div>
            ))
          ) : (
            <p className="searchable-select-empty">{noResultsMessage}</p>
          )}
        </div>
      )}
    </div>
  );
}
