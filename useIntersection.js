const { useRef, useEffect } = require("react");

const useIntersectionObserver = (onIntersect) => {
  const observerRef = useRef(null);
  const targetRef = useRef(null);

  useEffect(() => {
    if (typeof IntersectionObserver !== "undefined" && targetRef.current) {
      observerRef.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            onIntersect();
          }
        },
        {
          threshold: 0.5,
        }
      );
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [onIntersect]);

  return targetRef;
};
