import { forwardRef } from "react"

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const defaultStyles = "bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 block w-full p-2.5" 

const Input = forwardRef<HTMLInputElement, InputProps>(({className, ...props}, ref) => {
  return(
<input className={`${defaultStyles} ${className?? ""}`} {...props} ref={ref} />
  )
})

export default Input


// interface InputProps{
// type:"text" | "password" | "email" | "number" | "tel" | "url" | "search" | "date" | "time" | "datetime-local" | "month" | "week" | "color" | "file" | "checkbox" | "radio" | "range" | "hidden" | "submit" | "reset" | "button" | "image",
// id:string
// placeholder:string,
// required?:boolean
// className?:string
// reference?:any
// }

// const defaultStyles = "bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 block w-full p-2.5" 

// function Input(props:InputProps) {
//   return (
//     <input type={props.type} id={props.id} placeholder={props.placeholder} required={props.required} ref={props.reference} className={`${props.className} ${defaultStyles}`} />
//   )
// }

// export default Input