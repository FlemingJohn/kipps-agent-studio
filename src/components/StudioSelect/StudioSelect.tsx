import { useEffect, useRef, useState } from "react";
import { SearchIcon } from "../../icons/ui/GeneralIcons";
import "./StudioSelect.css";

export interface StudioSelectOption {
  value: string;
  label: string;
}

interface StudioSelectProps {
  label?: string;
  value: string;
  options: StudioSelectOption[];
  onChange: (value: string) => void;
  searchable?: boolean;
  compact?: boolean;
}

export function StudioSelect({
  label,
  value,
  options,
  onChange,
  searchable = false,
  compact = false,
}: StudioSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent): void {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);
  const normalized = searchQuery.trim().toLowerCase();
  const visibleOptions = searchable
    ? options.filter((opt) => opt.label.toLowerCase().includes(normalized))
    : options;

  return (
    <div
      ref={containerRef}
      className={compact ? "studio-select studio-select-compact" : "studio-select"}
    >
      <button
        type="button"
        className={
          isOpen
            ? "studio-select-trigger studio-select-trigger-open"
            : "studio-select-trigger"
        }
        aria-expanded={isOpen}
        onClick={() => {
          setIsOpen((current) => !current);
          setSearchQuery("");
        }}
      >
        <span className="studio-select-value-wrap">
          {label ? <span className="studio-select-label">{label}</span> : null}
          <span className="studio-select-value">
            {selectedOption?.label ?? value}
          </span>
        </span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className={isOpen ? "studio-select-caret studio-select-caret-open" : "studio-select-caret"}
        >
          <path
            d="M4.2 6.2L8 10L11.8 6.2"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {isOpen ? (
        <div className="studio-select-menu" role="listbox">
          {searchable ? (
            <div className="studio-select-search">
              <SearchIcon size={12} />
              <input
                type="text"
                autoFocus
                placeholder="Filter options"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
            </div>
          ) : null}

          <div className="studio-select-list">
            {visibleOptions.length === 0 ? (
              <div className="studio-select-empty">No matching options</div>
            ) : (
              visibleOptions.map((option) => {
                const isSelected = option.value === value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={
                      isSelected
                        ? "studio-select-option studio-select-option-selected"
                        : "studio-select-option"
                    }
                    onClick={() => {
                      onChange(option.value);
                      setIsOpen(false);
                    }}
                  >
                    <span>{option.label}</span>
                    {isSelected ? (
                      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                          d="M3.5 8.2L6.6 11.2L12.6 5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : null}
                  </button>
                );
              })
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
