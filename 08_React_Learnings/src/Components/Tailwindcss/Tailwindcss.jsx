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
        <div>
            <h1 className="rounded-xl bg-emerald-500 px-8 py-4 text-3xl font-bold text-white shadow-lg">
            Tailwind CSS is working!
            </h1>
            <div className="mx-auto my-6 max-w-md rounded-2xl border border-yellow-200 bg-yellow-50 p-5 shadow-md">
            <div className="mb-3 flex items-center justify-between border-b border-yellow-200/80 pb-2">
                <h2 className="text-base font-semibold text-gray-800">Notes</h2>
                <span className="text-xs text-gray-500">Just now</span>
            </div>
            <div className="min-h-40 whitespace-pre-wrap text-sm leading-relaxed text-gray-700 outline-none">
                    <ul className='font-bold'>
                        Steps to import Tailwind CSS
                        <li className='font-normal'>
                            1. :npm install tailwindcss
                        </li>
                        <li className='font-normal'>
                            2. :npm install tailwindcss @tailwindcss/vite
                        </li>
                        <li className='font-normal'>
                            3. Update vite.config.js to add
                        </li>
                        <li className='list-inside list-disc font-normal'>
                                a.import tailwindcss from '@tailwindcss/vite'
                        </li>
                        <li className='list-inside list-disc font-normal'>
                                b.plugins:[react(),tailwindcss()]
                        </li>
                        <li className='font-normal'>
                            4. In css file, @import "tailwindcss";
                        </li>
                        <li className='font-normal'>
                            5. To use tailwind in html, use className tag
                        </li>
                        
                    </ul>
            </div>
            </div>
        </div>
    </div>

    
    
    );
}


export default Tailwindcss
