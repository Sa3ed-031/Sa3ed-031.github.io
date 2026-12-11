import clsx from "clsx";
import { useEffect, useRef } from "react";
import { MdTableRows } from "react-icons/md";

import useActiveSection from "../hooks/useActiveSection";

const TheHeader = ({
  headerLinks,
  showDropDownHeader,
  setShowDropDownHeader,
}) => {
  const headerRef = useRef(null);
  const activeId = useActiveSection(headerLinks);

  // Share the real header height with CSS (scroll-padding-top) and the scroll spy,
  // so anchor links always stop right below the header on every screen size
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const setHeight = () => {
      document.documentElement.style.setProperty(
        "--header-height",
        `${header.offsetHeight}px`,
      );
    };

    setHeight();
    const observer = new ResizeObserver(setHeight);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      ref={headerRef}
      className="fixed top-0 right-0 left-0 z-10 flex w-full justify-around backdrop-blur-[30px] max-md:justify-between upto-655:px-4"
    >
      <div className="p-4 text-[1.1rem] font-bold text-cloud hover:scale-108 max-md:pr-0 from-1537:text-[2rem]">
        <span className="text-lavender">Saeed</span> Al-Haj Hussein
      </div>

      {/* Same size and round hover highlight as the old MUI IconButton */}
      <button
        type="button"
        aria-label="Toggle navigation menu"
        aria-expanded={showDropDownHeader}
        className="hidden cursor-pointer rounded-full p-2 text-[1.5rem] text-indigo-brand transition-all duration-600 ease-in-out hover:bg-black/4 max-md:block"
        onClick={() => {
          setShowDropDownHeader((prev) => !prev);
        }}
      >
        <MdTableRows aria-hidden="true" />
      </button>

      <div
        className={clsx(
          "relative flex gap-3.5 max-md:gap-0",
          "max-md:absolute max-md:top-full max-md:right-0 max-md:w-full max-md:flex-col max-md:gap-2 max-md:overflow-hidden max-md:border-3 max-md:border-indigo-brand/50 max-md:bg-surface/92",
          showDropDownHeader ? "max-md:flex" : "max-md:hidden",
        )}
      >
        {headerLinks.map((link) => (
          <a
            key={link}
            href={`#${link}`}
            aria-current={activeId === link ? "location" : undefined}
            className={clsx(
              "h-[98%] border-b-[0.1rem] p-4 px-2.5 text-[1.1rem] font-bold hover:border-b-lavender hover:text-lavender from-1537:text-[2rem] upto-655:transition-all upto-655:duration-400 upto-655:ease-in-out upto-655:last:hover:border-transparent",
              activeId === link
                ? "border-b-lavender text-lavender"
                : "border-b-transparent text-cloud",
            )}
          >
            {link}
          </a>
        ))}
      </div>
    </header>
  );
};

export default TheHeader;
