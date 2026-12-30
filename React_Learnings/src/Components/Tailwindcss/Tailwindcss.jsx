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
function Tailwindcss() {
    return (
    <div className="flex min-h-screen items-center justify-center bg-slate-900">
        <h1 className="rounded-xl bg-emerald-500 px-8 py-4 text-3xl font-bold text-white shadow-lg">
        Tailwind CSS is working!
        </h1>
    </div>
    );
}


export default Tailwindcss
