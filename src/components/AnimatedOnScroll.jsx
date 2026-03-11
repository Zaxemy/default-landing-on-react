import { useEffect, useRef, useState } from "react";

const AnimatedOnScroll = ({ children, delay = 0, className = "" }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`scroll-fade-right-initial ${isVisible ? "animate-fade-in-right" : ""} ${className}`}
      style={isVisible ? { animationDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
};

export default AnimatedOnScroll;

