import { AlertTriangle, X } from 'lucide-react';
import { useParams } from 'react-router-dom';
import Input from './Input';
import Label from './Label';
import axios from 'axios';
import { APP_BACKEND_URL } from '../config';
import { useForm, type SubmitHandler } from 'react-hook-form';

interface InputProps {
    input:string,
}

interface EditTitleProps {
  showEdit: () => void;
}

const EditTitle = ({  showEdit }: EditTitleProps) => {
  const {title} = useParams<{title:string}>()

  const {register, handleSubmit} = useForm<InputProps>()

const updateFolder:SubmitHandler<InputProps> = async (data) => {

try {
    const res = await axios.patch(`${APP_BACKEND_URL}/${title}/updateTitle`, {
        oldTitle:title,
        input:data.input
    },{headers:{Authorization:`Bearer ${localStorage.getItem("token")}`}})
        console.log(res.data)
        if(res.status===200){
            showEdit();
        }
} catch (error:any) {
    console.log(error.response);
    showEdit();
}

}



  return (
    // Backdrop
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
        
        {/* Close Icon */}
        <button 
onClick={showEdit}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="h-5 w-5" strokeWidth={2.5} />
        </button>

        {/* Header Section */}
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-500">
            <AlertTriangle className="h-5 w-5" strokeWidth={2.5} />
          </div>
          
          <div className="mt-1 w-full">
            <h2 className="text-2xl font-bold text-gray-900">Edit Folder Name?</h2>
            
            <p className="mt-3 text-base text-gray-700">
              Are you sure you want to edit the Folder "{title}"?
            </p>

            {/* Input Section */}
            <form className="mt-5 flex-col" onSubmit={handleSubmit(updateFolder)} >
            <Label classname='mb-2 block text-sm font-bold text-gray-900' htmlFor="ttile" text='Type the new Folder name.' />
              <Input {...register("input")} id="title" type="text" className='w-full rounded-lg border-2 border-blue-500 p-2.5 text-gray-900 focus:outline-none focus:ring-0' />
        <div className="mt-8 flex  justify-center gap-3">
          <button
          onClick={showEdit}
            className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 focus:outline-none"
          >
            Cancel
          </button>
          <button type='submit'

            className={`rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-colors focus:outline-none bg-indigo-600  hover:bg-indigo-700 `}
          >
            Edit
          </button>
        </div>
            </form>
          </div>
        </div>

        {/* Footer Buttons */}

        
      </div>
    </div>
  );
};

export default EditTitle;