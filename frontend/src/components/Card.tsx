import axios from 'axios';
import { FileText, Image as ImageIcon, Video, Music, ExternalLink, Link2, Trash, SquarePen } from 'lucide-react';
import { APP_BACKEND_URL } from '../config';
import {  useParams } from 'react-router-dom';

interface ContentCardProps {
  heading: string;
  link: string;
  type: string;
  description: string;
}

const Card = ({ 
  heading, 
  link, 
  type,
  description
}: ContentCardProps) => {
  
  const getIcon = (type: string) => {
    switch (type) {
      case "image": return <ImageIcon className="w-6 h-6 text-indigo-700" />;
      case "video": return <Video className="w-6 h-6 text-indigo-700" />;
      case "audio": return <Music className="w-6 h-6 text-indigo-700" />;
      default: return <FileText className="w-6 h-6 text-indigo-700" />;
    }
  };

  const {title} = useParams<{title:string}>()

  const deleteContent = async () => {
    console.log(heading);

try {

  const res = await axios.delete(`${APP_BACKEND_URL}/${title}/deleteContent`, {
headers:{
  Authorization:`Bearer ${localStorage.getItem("token")}`
},
data:{
  heading:heading.toString()
}
    })

    if(res.status === 200){
      console.log(res.data)
    }

} catch (error:any) {
  console.log(error.response)
}

  }

  return (

    <div className="flex flex-col h-full w-full max-w-80 p-6 bg-white border border-neutral-100 rounded-3xl shadow-sm hover:shadow-lg transition-all duration-300 ease-out border-b-4 border-b-neutral-100 hover:border-b-indigo-500">
      

      <div className="flex-grow">

        <div className="flex items-start justify-between mb-6">
          <div className="p-3 bg-neutral-50 rounded-2xl">
            {getIcon(type)}
          </div>
<div className='flex gap-3'>
          <button className=" py-2 text-[11px] font-bold uppercase tracking-wider text-indigo-600  rounded-full cursor-pointer">
            <SquarePen className='w-6 h-5 text-indigo-700'/>
          </button>
            <button onClick={deleteContent} className=" py-2 text-[11px] font-bold uppercase tracking-wider text-indigo-600  rounded-full cursor-pointer">
            <Trash className='w-6 h-5 text-indigo-700'/>
          </button>

</div>
        </div>


        <div className="space-y-4 mb-6">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold mb-1">Heading</p>
            <h2 className="text-xl font-bold text-neutral-900 leading-tight">{heading}</h2>
          </div>
          
          {description && (
            <div>
              <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold mb-1">Description</p>
              <p className="text-sm text-neutral-600 leading-relaxed line-clamp-3">{description}</p>
            </div>
          )}
          
          <div>
            <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold mb-1">Resource Link</p>
            <div className="flex items-center gap-2 text-neutral-600 bg-neutral-50 p-2 rounded-lg border border-neutral-100">
              <Link2 className="w-4 h-4" />
              <span className="text-xs font-mono truncate">{link}</span>
            </div>
          </div>
        </div>
      </div>

      <a 
        href={link} 
        target="_blank" 
        rel="noopener noreferrer"
        className="mt-auto flex items-center justify-center gap-2 w-full py-3 bg-indigo-600 text-white text-sm font-semibold rounded-2xl hover:bg-indigo-700 transition-all duration-200"
      >
        Open Resource <ExternalLink className="w-4 h-4" />
      </a>
    </div>
  )
}

export default Card;