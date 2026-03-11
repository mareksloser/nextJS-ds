// app/page.tsx
"use client";

import React, { useState } from "react";
import {GovButton, GovCard, GovInfobar} from "@gov-design-system-ce/react";

export default function Home() {
  const [clicks, setClicks] = useState(0);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setClicks((prev) => prev + 1);
  };

  return (
      <main style={{maxWidth: "800px", margin: "40px auto", padding: "0 20px"}}>
          <div className="bg-black text-white">
              Title
              <GovButton variant="primary">
                  b-back
              </GovButton>
          </div>


          {/* Informační pruh (Infobar) */}
          <div style={{marginBottom: "24px"}}>
              <GovInfobar variant="info">
                  Vítejte v ukázkové Next.js aplikaci postavené na Design systému gov.cz
              </GovInfobar>
          </div>

          {/* Karta (Card) */}
          <GovCard>
              <div style={{padding: "24px"}}>
                  <h1 style={{fontSize: "2rem", marginBottom: "16px"}}>
                      Státní Design Systém v Reactu
                  </h1>
                  <p style={{marginBottom: "24px", lineHeight: "1.5"}}>
                      Toto je jednoduchý testovací příklad implementace knihovny
                      <code>@gov-design-system-ce/react</code> v prostředí Next.js.
                  </p>

                  {/* Tlačítko (Button) */}
                  <GovButton
                      color="primary"
                      type="solid"
                      onClick={handleClick}
                  >
                      Kliknuto: {clicks} krát
                  </GovButton>
              </div>
          </GovCard>

      </main>
  );
}