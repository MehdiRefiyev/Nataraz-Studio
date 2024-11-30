import React, { useEffect, useRef, ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface AnimationWrapperProps {
  children: ReactNode; // Explicitly declare the children prop type
}

const AnimationWrapper: React.FC<AnimationWrapperProps> = ({ children }) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const childElements = wrapperRef.current?.children;

    if (childElements) {
      Array.from(childElements).forEach((child) => {
        if (child instanceof HTMLElement) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: child,
              start: "top 80%",
              end: "top 30%",
              toggleActions: "play none none none",
              once: true,
            },
          });

          tl.fromTo(
            child,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1 }
          );
        } else {
          console.warn("Invalid child element for ScrollTrigger", child);
        }
      });
    }

    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return <div ref={wrapperRef}>{children}</div>;
};

export default AnimationWrapper;
