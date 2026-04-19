"use client";

import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import { Grave } from "../../types/grave";
import { deleteGrave } from "../../lib/api/graveyard";
import "./page.css";

export default function GravePage() {
  const { data: session } = useSession();
  const [graves, setGraves] = useState<Grave[]>([]);

  useEffect(() => {
    if (!session?.user?.name) return;
    

    async function fetchGraves() {
      const res = await fetch(`/api/usersGraveyard?username=${session?.user?.name}`);
      const data = await res.json();
      setGraves(data);
    }

    fetchGraves();
  }, [session]);


  async function handleDelete(id: string) {
  await deleteGrave(id);
  setGraves((prev) => prev.filter((g) => g._id !== id));
}

  return (
    <div className="users-graveyard">
      {graves.map((grave) => (
        <div className="users-graveyard-item" key={grave._id}>
          {grave.projectName}
          <button onClick={() => handleDelete(grave._id)}>Видалити</button>
        </div>
      ))}
    </div>
  );
}