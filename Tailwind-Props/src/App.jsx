// So in this project, I've imported tailwindcss using the guide on their website

//* Steps to import tailwind css

// 1. :npm install tailwindcss
// 2. :npm install tailwindcss @tailwindcss/vite
// 3. Update vite.config.js to add
//    a.import tailwindcss from '@tailwindcss/vite'
//    b.plugins:[react(),tailwindcss()]
// 4. In css file, @import "tailwindcss";
// 5. To use tailwind in html, use className tag

import { useState } from 'react'
function App() {
  return (
    <>
    {/* Imported a component from website */}
    <div
      className="flex flex-col rounded-xl  p-4"
      style={{
        border: "0.88px solid",

        backdropFilter: "saturate(180%) blur(14px)",
        background: " #ffffff0d",
      }}
    >
      <div>
        <img
          src="https://res.cloudinary.com/ddcg0rzlo/image/upload/v1652470298/9StaF0UBJfih_df0248.gif"
          alt="nft-gif"
          width="350"
          height="350"
          className="rounded-xl"
        />
      </div>
      <div className="flex flex-col  rounded-b-xl py-4 ">
        <div className="flex justify-between">
          <h1 className="font-RubikBold ">Bored ape nft accidental</h1>
          <h1 className="font-bold font-RubikBold">Price</h1>
        </div>
        <div className="flex  justify-between font-mono">
          <p>#345</p>
          <p>0.01</p>
        </div>
      </div>
    </div>
    </>
  );
}


export default App
