interface LabelProps{
    htmlFor:string,
    text:string,
    classname:string
}


function Label(props:LabelProps) {
  return (
    <label htmlFor={props.htmlFor} className={props.classname}> {props.text} </label>
  )
}

export default Label