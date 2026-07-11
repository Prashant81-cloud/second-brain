import { useState, type Dispatch, type SetStateAction } from "react"
import Button from "./Button"
import { useForm ,type SubmitHandler} from "react-hook-form"
import Input from "./Input"
import api from "../utils/api"
import { APP_BACKEND_URL } from "../config"

interface UploadComponentProps{
setDocLink:Dispatch<SetStateAction<string>>,
setOpenUpload:Dispatch<SetStateAction<boolean>>,
openUpload:boolean
}

interface Input{
file:FileList
}

function UploadComponent({setDocLink,setOpenUpload,openUpload}:UploadComponentProps) {

    const {register, handleSubmit} = useForm<Input>()
    const[loading, setLoading] = useState(false)


    const uploadDoc:SubmitHandler<Input> = async (data) => {
const file = data.file[0];
if(!file){
    return;
}

const formData = new FormData();
formData.append("doc", file)

try {
    setLoading(true)
    const res = await api.post(`${APP_BACKEND_URL}/uploadFile`,formData,{
        headers:{
            "Content-Type": "multipart/form-data",
            "Authorization":`Bearer ${localStorage.getItem('token')}`}
    })
    console.log(res)
    if(res.status === 200){
setDocLink(res.data.signedUrl)
setOpenUpload(false)
    }
} catch (error:any) {
    console.log(error.response)
    setLoading(true)
}finally{
setLoading(false)
}
    }

  return (


<form onSubmit={handleSubmit(uploadDoc)}  encType="multipart/form-data" className={`${openUpload?"flex":"hidden"} fixed inset-0 flex-col gap-5 flex justify-center items-center absolute z-100 shadow-lg bg-black/70 h-screen w-screen`}>

<div className="flex items-center justify-center w-96 ">

    <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <svg className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
            </svg>
            <p className="mb-2 text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
        </div>
        <Input {...register("file")} id="dropzone-file" type="file" className="hidden"  />
    </label>

</div> 
<Button loading={loading} disabled={loading} text="Upload File" type="submit" dynamicStyle="!w-fit bg-gray-600 hover:bg-gray-700 text-white font-bold font-bold py-2 px-4 rounded w-40" />
    </form>


  )
}

export default UploadComponent
