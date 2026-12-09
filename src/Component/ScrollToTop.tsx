import { useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// Scroll window to top on every new navigation (link click / navigate()).
// Back/forward (POP) is skipped so the browser can restore the previous position.
const ScrollToTop = () => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    if (navigationType !== "POP") {
      window.scrollTo(0, 0);
    }
  }, [pathname, navigationType]);

  return null;
};

export default ScrollToTop;
