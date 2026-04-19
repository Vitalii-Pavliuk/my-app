"use client";
import { useState, useEffect } from "react";
import { getGraveyardByTech } from "../../lib/api/graveyard";
import { Grave } from "../../types/grave";
import { GraveCard } from "../../components/GraveCard/GraveCard";
import Filter from "../../components/Filter/Filter";
import "./page.css";

export default function GraveYard() {
  const [graves, setGraves] = useState<Grave[]>([]);
  const [selectedTech, setSelectedTech] = useState("");

  useEffect(() => {
    getGraveyardByTech(selectedTech)
      .then(setGraves)
      .catch(console.error);
  }, [selectedTech]);

  return (
    <>
      <Filter onFilterChange={setSelectedTech} />
      <div className="grave-card-container">
        {graves.map((grave) => (
          <GraveCard key={grave._id} graveyard={grave} />
        ))}
      </div>
    </>
  );
}