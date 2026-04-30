import { useRef, useEffect } from "react";
import "./StackedCards.css";

export default function StackedCards({ sections }) {
  const containerRef = useRef(null);

  useEffect(() => {
    // Stacked scroll effect logic can be added here if needed
    // For now, we keep the sections in normal flow
  }, []);

  return (
    <div ref={containerRef}>
      {sections.map((section) => (
        <div key={section.id} id={section.id}>
          {section.component}
        </div>
      ))}
    </div>
  );
}