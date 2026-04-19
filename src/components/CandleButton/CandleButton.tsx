"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";

interface Props {
  graveId: string;
  initialCandles: string[];
}

export const CandleButton = ({ graveId, initialCandles }: Props) => {
  const { data: session } = useSession();
  const [candles, setCandles] = useState(initialCandles);

  const username = session?.user?.username;
  const hasLit = username ? candles.includes(username) : false;

  const handleCandle = async () => {
    if (!username) return alert("Увійдіть щоб запалити свічку");
    if (hasLit) return;
    if (window.confirm("Candles cost 50 UAH. I was too lazy to build a payment system, so if you click “OK” you’ll be redirected to a page where you can send the money. If you click “Cancel”… well, that’s disappointing")) {
    window.open("https://www.privat24.ua/send/j1hmy");
    }

    const res = await fetch(`/api/graveyard/${graveId}`, {
    method: "PATCH",
    body: JSON.stringify({
      addCandle: true,
    }),
  });


    if (res.ok) {
      const data = await res.json();
      setCandles(data.candles);
    }
  };

  return (
    <button onClick={handleCandle} disabled={hasLit}>
     {hasLit ? " Ви вже запалили свічку! Кількість свічок" : "Запалити свічку"} 🕯️ {candles.length} 
    </button>
  );
};