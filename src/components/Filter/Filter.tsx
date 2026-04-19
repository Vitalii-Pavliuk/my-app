"use client";
import { useEffect, useState } from "react";
import { getTechnologies } from "../../lib/api/graveyard";
import "./Filter.css";

interface Props {
  onFilterChange: (tech: string) => void;
}
export default function Filter({ onFilterChange }: Props) {
  
  const [technologies, setTechnologies] = useState<string[]>([]);

  useEffect(() => {
    getTechnologies().then(setTechnologies).catch(console.error);
  }, []);

  return (
    <div className="filter">
      <button onClick={() => onFilterChange("")}>
        All technologies
      </button>

      {technologies.map((tech) => (
        <button
          key={tech}
          onClick={() => onFilterChange(tech)}
        >
          {tech}
        </button>
      ))}
    </div>
  );
}