import { useEffect, useState } from "react";

const current = () => window.location.pathname.replace(/\/+$/, "") || "/";

// The site has two pages, "/" and "/photos". This keeps the path in state and
// follows the browser's back and forward buttons.
export const usePath = () => {
  const [path, setPath] = useState(current);
  useEffect(() => {
    const sync = () => setPath(current());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  return path;
};

// Link to another page of the site without a full reload (and loading screen).
export const RouteLink = ({ to, children, ...rest }) => {
  const onClick = (e) => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    window.history.pushState(null, "", to);
    window.dispatchEvent(new PopStateEvent("popstate"));
    // After the new page has rendered, before it is painted.
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "instant" }));
  };
  return (
    <a href={to} onClick={onClick} {...rest}>
      {children}
    </a>
  );
};
