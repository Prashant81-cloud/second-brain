import { Share2, Plus } from 'lucide-react';
import Button from './Button'; // Adjust path as needed
import { useState } from 'react';
import CreateContent from './CreateContent';

interface NavbarProps {
  title: string;
  showShareLink:() => void;
}

const Navbar = ({ title, showShareLink }: NavbarProps) => {

    const [content, setContent] = useState(false)

    function controlContent(){
        setContent(!content)
    }

  return (
<div className="flex justify-between items-center h-16 px-8 bg-white ">
      
      {/* Title */}
      <h1 className="text-2xl font-bold text-slate-900">{title}</h1>

      {/* Actions */}
      <div className="flex items-center gap-3">

        {/* "Share Brain" Button */}
        <Button
          onClick={showShareLink}
          text="Share Brain" 
          type="button"
          startIcon={<Share2 size={18} />}
          dynamicStyle="!w-auto px-5 py-2.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-medium"
        />

        {/* "Add Content" Button */}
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

export default Navbar;