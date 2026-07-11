import { AlertTriangle, X } from 'lucide-react';
import { useParams } from 'react-router-dom';
import Label from './Label';
import api from '../utils/api';
import { APP_BACKEND_URL } from '../config';




interface EditTitleProps {
  showDelete: () => void;
}

const DeleteTitle = ({  showDelete }: EditTitleProps) => {
  const {title} = useParams<{title:string}>()


const deleteFolder= async () => {

try {
    const res = await api.delete(`${APP_BACKEND_URL}/${title}/deleteTitle`,{
        headers:{Authorization:`Bearer ${localStorage.getItem("token")}`}
    })
        console.log(res.data)
        if(res.status===200){
            showDelete();
        }
} catch (error:any) {
    console.log(error.response);
    showDelete();
}

}




  return (
    // Backdrop
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
        
        {/* Close Icon */}
        <button 
onClick={showDelete}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="h-5 w-5" strokeWidth={2.5} />
        </button>

        {/* Header Section */}
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-500">
            <AlertTriangle className="h-5 w-5" strokeWidth={2.5} />
          </div>
          
          <div className="mt-1 w-full">
            <h2 className="text-2xl font-bold text-gray-900">Delete Folder</h2>
            
                        <Label classname='mb-3 block text-md font-bold text-gray-900 mt-3' htmlFor="ttile" text={`Are You sure u wants to delete "${title}"`} />
            <p className=" text-base text-gray-700">
            By deleting this Folder you will loose all your saved data for this folder.
            </p>



        <div className="mt-8 flex  justify-center gap-3">
          <button
          onClick={showDelete}
            className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 focus:outline-none"
          >
            Cancel
          </button>
          <button  type='submit'
                    onClick={deleteFolder}
            className={`rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-colors focus:outline-none bg-red-600  hover:bg-red-700 `}
          >
            Delete
          </button>
        </div>

          </div>
        </div>

        {/* Footer Buttons */}

        
      </div>
    </div>
  );
};

export default DeleteTitle;
