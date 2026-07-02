import {  Plus, Copy } from 'lucide-react';
import Button from './Button'; // Adjust path as needed
import { useEffect, useState } from 'react';
import CreateContent from './CreateContent';
import axios from 'axios';
import { APP_BACKEND_URL } from '../config';
import { useParams } from 'react-router-dom';

interface LinkNavbarProps {
  heading: string;
  showCreateContent:() => void;
}

const LinkNavbar = ({ heading, showCreateContent }: LinkNavbarProps) => {

    const [content, setContent] = useState(false)
    const [editable, setEditable] = useState(false)
    const {title} = useParams<{title:string}>()
    const {hashTitleId} = useParams<{hashTitleId:string}>()
    

    function controlContent(){
        showCreateContent()
    }

    async function checkEdit() {
        try {
        const res = await axios.get(`${APP_BACKEND_URL}/${title}/${hashTitleId}/canEdit`)
        console.log(res.data)
        setEditable(res.data.canEdit);
        } catch (error:any) {
            console.log(error.response)
            setEditable(false)
        }
    }

    async function DuplicateContent(){
        try {
        const res = await axios.post(`${APP_BACKEND_URL}/${title}/${hashTitleId}/copyLinkContent`,{}, {
            headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}
        })
        console.log(res)
        if(res.status === 201){
            console.log(res.data)
        }
        } catch (error:any) {
            console.log(error.response)
        }
    }

    useEffect(() => {
checkEdit();

const interval = setInterval(checkEdit, 5000);

return () => clearInterval(interval);

    },[title,hashTitleId])

  return (
<div className="flex justify-between items-center h-16 px-8 bg-white ">
      
      {/* Title */}
      <h1 className="text-2xl font-bold text-slate-900">{heading}</h1>

      {/* Actions */}
      <div className="flex items-center gap-3">

        {/* "Share Brain" Button */}



{editable &&  <Button 
        onClick={DuplicateContent}
          text="Duplicate" 
          type="button"
          startIcon={<Copy size={18} />}
          dynamicStyle="!w-auto px-5 py-2.5 bg-[#DFE7FF] text-indigo-700 hover:bg-indigo-200 font-medium"
        />}
<Button 
        onClick={controlContent}
          text="Add Content" 
          type="button"
          startIcon={<Plus size={18} />}
          dynamicStyle="!w-auto px-5 py-2.5 bg-indigo-600 text-white hover:bg-indigo-700 font-medium"
        />
      </div>

<CreateContent open={content} onClose={() => setContent(!content)} />

    </div>
  );
};

export default LinkNavbar;