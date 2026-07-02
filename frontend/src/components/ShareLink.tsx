import { useState } from 'react';
import { X, Link2, Copy, Check, ShieldAlert, ShieldCheck } from 'lucide-react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { APP_BACKEND_URL } from '../config';
import Button from './Button';

interface ShareLinkProps {
    showShareLink: () => void;
}

const ShareLink = ({ 
    showShareLink
}: ShareLinkProps) => {

    const [copied, setCopied] = useState(false);
    const [isEditable, setIsEditable] = useState(false);
    const [isGenerated, setIsGenerated] = useState(false);
    const [shareUrl, setShareUrl] = useState<string>("")
    const {title} = useParams<{title:string}>()
    const [loading, setLoading] = useState(false)


const getUrl = async () => {
    setLoading(true)
try {
    const res = await axios.post(`${APP_BACKEND_URL}/${title}/addLink`,{},{
        headers:{Authorization:`Bearer ${localStorage.getItem("token")}`}
    })
    console.log(res.data)
    const hashTitleId = res.data.link.hashTitleId
    if(res.status === 201){
        setShareUrl(`http://localhost:5173/app/${title}/${hashTitleId}`)
            setLoading(false)
    }
} catch (error:any) {
    console.log(error.response)
    setLoading(false)
}finally{
    setIsGenerated(true)
}
    }

const canEdit = async () => {
    console.log("editing")
    setIsEditable(true)
    try {
    const res = await axios.patch(`${APP_BACKEND_URL}/${title}/canEdit`,{},{
    headers:{Authorization:`Bearer ${localStorage.getItem("token")}`}
    })
    if(res.status === 200){
        setIsEditable(true)
    }

        } catch (error:any) {
            console.log(error.response)
        }
    }

    const handleCopy = async () => {
    try {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    } catch (err) {
        console.error("Failed to copy text: ", err);
    }
    };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm transition-all">
      <div className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl border border-neutral-100">
        
        <button 
          onClick={showShareLink}
          className="absolute right-5 top-5 text-neutral-400 hover:text-neutral-600 transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" strokeWidth={2.5} />
        </button>

        <div className="flex flex-col items-center mt-2 mb-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 mb-4">
            <Link2 className="h-6 w-6" strokeWidth={2.5} />
          </div>
          <h2 className="text-xl font-bold text-neutral-900">Share your Brain</h2>
          {/* Dynamically update the description based on the current step */}
          <p className="mt-2 text-sm text-neutral-500 max-w-[260px]">
            {isGenerated 
              ? `Anyone with this link can ${isEditable ? 'view and edit' : 'view'} the contents of this folder.`
              : 'Generate a secure link to share this folder with others.'}
          </p>
        </div>

        {/* Conditional Rendering Block */}
        {!isGenerated ? (
        <Button loading={loading} disabled={loading} text='Generate Link' onClick={getUrl} type='button' dynamicStyle='w-full py-3.5 bg-indigo-600 text-white text-sm font-bold !rounded-2xl hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-600/20'  />
        ) : (

          /* Step 2: Post-generation UI */
          <div className="space-y-4 animate-fade-in">
            {/* Link & Copy Section */}
            <div className="flex items-center gap-2 p-1.5 bg-neutral-50 border border-neutral-200 rounded-2xl">
              <div className="flex-1 overflow-hidden px-3">
                <p className="text-sm font-mono text-neutral-600 truncate selection:bg-indigo-100">
                  {shareUrl}
                </p>
              </div>
              <button
                onClick={handleCopy}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer ${
                  copied 
                    ? 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-md shadow-emerald-500/20' 
                    : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-600/20'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" /> Copy
                  </>
                )}
              </button>
            </div>

            {/* Permissions Toggle Section */}
            <div className="flex items-center justify-between p-4 bg-white border border-neutral-200 rounded-2xl">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${isEditable ? 'bg-amber-50 text-amber-600' : 'bg-neutral-50 text-neutral-500'}`}>
                  {isEditable ? <ShieldAlert className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-neutral-900">Allow Editing</span>
                  <span className="text-xs text-neutral-500 font-medium">Recipients can modify content</span>
                </div>
              </div>
              
              {/* Custom Tailwind Toggle - One Way Lock */}
              <button
                onClick={canEdit}
                disabled={isEditable}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  isEditable 
                    ? 'bg-indigo-600 cursor-not-allowed opacity-90' 
                    : 'bg-neutral-300 cursor-pointer hover:bg-neutral-400'
                }`}
                role="switch"
                aria-checked={isEditable}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    isEditable ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ShareLink;