

export default function Loading() {
  return (
    <div className="flex items-center justify-center h-screen">
      {/* Injecting CSS directly for plug-and-play usage */}
      <style>
        {`
.brain-path {
  stroke-dasharray: 15;
  animation: flow-energy 5s linear infinite;
}

.brain-wrapper {
  animation: throb 4s ease-in-out infinite;
}
          
          @keyframes flow-energy {
            from { stroke-dashoffset: 100; }
            to { stroke-dashoffset: 0; }
          }
          
          @keyframes throb {
            0%, 100% { 
              transform: scale(1); 
              filter: drop-shadow(0 0 2px rgba(79, 70, 229, 0.2)); 
            }
            50% { 
              transform: scale(1.08); 
              filter: drop-shadow(0 0 12px rgba(79, 70, 229, 0.8)); 
            }
          }
        `}
      </style>

      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="2" /* FIXED: 3.5 was too thick and ruined the details */
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`w-50 h-50 stroke-indigo-600 brain-wrapper`}
      >
        <path className="brain-path" d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
        <path className="brain-path" d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
        <path className="brain-path" d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
        <path className="brain-path" d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
        <path className="brain-path" d="M6.002 6.5A3 3 0 0 1 5.603 5.125" />
      </svg>
    </div>
  );
}