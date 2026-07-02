
interface SizeProps{
    size:"sm" | "md" | "lg" | "xl" | "2xl"
}

const sizeVarients = {
    "sm":"size-2",
    "md":"size-4",
    "lg":"size-6",
    "xl":"size-8",
    "2xl":"size-10",
}

function Brain(props:SizeProps) {
  return (
<svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${sizeVarients[props.size]} stroke-indigo-600`}

    >
      <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
      <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
      <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
      <path d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
      <path d="M6.002 6.5A3 3 0 0 1 5.603 5.125" />
    </svg>
  )
}

export default Brain