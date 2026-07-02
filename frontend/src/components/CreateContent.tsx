import { useForm, type SubmitHandler } from "react-hook-form"
import Input from "../components/Input";
import Label from "../components/Label";
import Button from "../components/Button";
import axios from "axios";
import { APP_BACKEND_URL } from "../config";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import UploadComponent from "./UploadComponent";

interface Input{
    heading:string,
    link:string,
    type:string,
    description:string
}

interface CreateContentProps {
    open:boolean,
    onClose:() => void
}

function CreateContent({open, onClose}:CreateContentProps) {

    const {register, handleSubmit,reset ,watch} = useForm<Input>();
    const {title} = useParams<{title:string}>()
    const [uploadButton, setUploadButton] = useState(false)
    const [submitLink, setSubmitLink] = useState(false)
    const [docLink ,setDocLink] = useState<string>("");
    const [openUpload, setOpenUpload] = useState(false);

        const currentLink = watch("link")

    const onSubmit:SubmitHandler<Input> = async (data) => {

try {

   const res = await axios.post(`${APP_BACKEND_URL}/${title}/addContent`, {
heading:data.heading,
link:(data.link?data.link:docLink),
type:data.type,
description:data.description
  },{
    headers:{
      Authorization:`Bearer ${localStorage.getItem('token')}`
    }
  })

  if(res.status===201){

    reset();
    onClose()
  }

} catch (error:any) {
  console.log(error.response)
}finally{
setSubmitLink(false);
}
    }

const selectedType = watch("type");

useEffect(() => {

  if (currentLink?.toString().length > 0) {
    setUploadButton(true);
  } else {
    setUploadButton(false); 
  }
}, [currentLink, selectedType]);


const uploadDoc = () => {
setSubmitLink(true);
setOpenUpload(true)
}

const updateCross = () => {
    setSubmitLink(false);
onClose()
}

  return (
<div className={`absolute ${open?"":"hidden"} z-100 shadow-lg bg-black/50 h-screen w-screen inset-0 fixed flex items-center justify-center`}>

        <div className="bg-white p-4 rounded">
            <div className="flex items-center justify-between w-full mb-4">
                <h1 className=" "></h1>
            <h1 className="font-bold text-xl">Add Content</h1>
<button onClick={updateCross} className="cursor-pointer" >
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className={`size-6`}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
</svg>
</button>
</div>

<div className="flex flex-col items-center jutify-center gap-4">

<form className="flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)} >
<div>
  <Label htmlFor="heading" text="Heading" classname="block mb-1 text-md font-medium text-gray-900" />
  <Input id="heading" {...register("heading")} type="text" placeholder="heading" className="h-10" />
</div>
<div >
  <Label htmlFor="link" text="Link" classname="block mb-1 text-md font-medium text-gray-900" />
<div className="flex items-center justify-center gap-5">
    <Input disabled={submitLink} {...register("link")} id="link"  type="text" placeholder="link" className="h-10" />
      or 
      <Button type="button" onClick={uploadDoc} disabled={uploadButton} text="Upload a document" dynamicStyle={`bg-gray-300 text-black h-10 ${uploadButton?"":"hover:bg-gray-400"}`} />
</div>
<div>
  <Label htmlFor="description" text="Description" classname="block mb-1 mt-5 text-md font-medium text-gray-900 " />
  <textarea id="description" {...register("description")} rows={4} cols={40}  placeholder="Description..." className=" bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 block w-full p-2.5" ></textarea>
</div>

<span className="block mb-1 text-md font-medium text-gray-900 mt-8">Select a type</span>
<select {...register("type")} className="bg-gray-50 border border-gray-300 text-gray-900  rounded-lg focus:ring-indigo-600 focus:border-indigo-600 block w-full p-2.5">

  <option value="image">Image</option>
  <option value="video">Video</option>
  <option value="article">Article</option>
  <option value="audio">Audio</option>
</select>

</div>

<div className="w-full flex items-center justify-center">
  <Button type="submit" text="Submit" dynamicStyle="bg-indigo-700 text-white h-10 !w-30 hover:bg-indigo-600" />
</div>

</form>
</div>

        </div>
<UploadComponent setDocLink={setDocLink} openUpload={openUpload}  setOpenUpload={setOpenUpload}  />

</div>
  )
}

export default CreateContent