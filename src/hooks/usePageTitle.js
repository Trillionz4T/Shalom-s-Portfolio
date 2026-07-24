import { useEffect } from "react";

export const usePageTitle = (title) => {
  useEffect(() => {
    const previous = document.title;
    document.title = title ? `${title} — Shalom Kiriinya` : "Shalom Kiriinya — Architect";
    return () => {
      document.title = previous;
    };
  }, [title]);
};
