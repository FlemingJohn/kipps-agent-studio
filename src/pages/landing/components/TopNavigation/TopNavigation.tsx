import { navigationLinks } from "../../../../data/landing/navigationData";
import { KippsMark } from "../../../../icons/brand/KippsMark";
import { ChevronDownIcon } from "../../../../icons/ui/GeneralIcons";
import type { TopNavigationProps } from "../../../../types/landing";
import { useTopNavigation } from "../../hooks/useTopNavigation";
import { PlatformMegaMenu } from "../PlatformMegaMenu/PlatformMegaMenu";
import "./TopNavigation.css";

export function TopNavigation({ onOpenModal }: TopNavigationProps) {
  const {
    openDropdownId,
    isPlatformMegaOpen,
    openDropdown,
    closeDropdown,
    toggleDropdown,
    jumpToSection,
  } = useTopNavigation();

  return (
    <div
      className={isPlatformMegaOpen ? "top-nav-shell top-nav-shell-mega" : "top-nav-shell"}
      onMouseLeave={closeDropdown}
    >
      <header className="top-nav">
        <a className="brand-link" href="#top" onMouseEnter={closeDropdown}>
          <KippsMark />
          <span>kipps</span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {navigationLinks.map((link) => {
            const hasDropdown = link.items !== undefined && link.items.length > 0;
            const isOpen = openDropdownId === link.id;
            const isMega = link.id === "platform";

            if (!hasDropdown) {
              return (
                <a
                  key={link.id}
                  className="nav-anchor"
                  href={link.href ?? "#platform"}
                  onMouseEnter={closeDropdown}
                >
                  {link.label}
                </a>
              );
            }

            return (
              <div
                key={link.id}
                className="nav-item-wrapper"
                onMouseEnter={() => openDropdown(link.id)}
              >
                <button
                  type="button"
                  className={isOpen ? "nav-trigger nav-trigger-active" : "nav-trigger"}
                  aria-expanded={isOpen}
                  onClick={() => toggleDropdown(link.id)}
                >
                  <span>{link.label}</span>
                  <ChevronDownIcon isOpen={isOpen} />
                </button>

                {!isMega && isOpen && link.items ? (
                  <div className="nav-dropdown" role="menu">
                    {link.items.map((subItem) => (
                      <button
                        key={subItem.title}
                        type="button"
                        className="nav-dropdown-item"
                        onClick={() => jumpToSection(subItem.targetId)}
                      >
                        <span className="nav-dropdown-title">{subItem.title}</span>
                        <span className="nav-dropdown-description">{subItem.description}</span>
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        <div className="nav-actions" onMouseEnter={closeDropdown}>
          <button type="button" className="button-glass" onClick={() => onOpenModal("demo")}>
            Book a demo
          </button>
          <button type="button" className="button-solid-white" onClick={() => onOpenModal("start")}>
            Start free
          </button>
        </div>
      </header>

      {isPlatformMegaOpen ? <PlatformMegaMenu onSelectTarget={jumpToSection} /> : null}
    </div>
  );
}
