import React, { useEffect, useState } from 'react';
import { 
  Settings, 
  FolderClosed,
  Plus,

  Trash,
  Pen
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';
import { useForm, type SubmitHandler  } from 'react-hook-form';
import Brain from '../icos/Brain';
import api from '../utils/api';
import { APP_BACKEND_URL } from '../config';
import ProfileCard from '../pages/ProfileCard';
import Loading from '../pages/Loading';




type Input = {
  title:string
}

interface FolderItem {
  id: string;
  title: string;
}

const createTitleUrl = `${APP_BACKEND_URL}/addTitle`
const getTitleUrl = `${APP_BACKEND_URL}/getTitle`

interface SidebarProps {
  showEdit: () => void;
  showDelete:() => void;
}

const Sidebar = ({ showEdit, showDelete }: SidebarProps) => {

  const {register,reset ,handleSubmit} = useForm<Input>()
  const [form, setForm] = useState(false)
  const [titles, setTitles] = useState<FolderItem[]>([]);
  const [loading, setLoading] = useState(false)
  const [profile, setProfile] = useState(false)






  const createTitle: SubmitHandler<Input> = async (data) => {
    console.log( typeof data.title)

    try {

      const res = await api.post(createTitleUrl, {
        input: data.title
      },{
        headers:{
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (res.status === 201) {
        console.log(res.data);
      }
    } catch (error:any) {
      console.error(error.response);
      setForm(false)

    }finally{
      reset();
      setForm(false)
      setLoading(false)
    }
  };

  const showForm = () => {
    setForm(!form);
  };

  async function getTitles() {
try {
  const res = await api.get(getTitleUrl,{
  headers:{
Authorization: `Bearer ${localStorage.getItem('token')}`
  }
})
setTitles(res.data.titles)
} catch (error:any) {
  console.log(error.response)
} 
  }




  useEffect(() => {

getTitles();

const interval = setInterval(() => {
  getTitles()
}, 5*1000);

return(() => {
  clearInterval(interval);
})

  },[])



if(loading) {return(<Loading/>)}


  return (
    <div className="w-[20%] h-screen bg-white border-r border-gray-100 flex flex-col justify-between p-6 fixed">
      



{/* Top Section */}
<div>
  <div className="flex items-center gap-2 mb-5 px-2">
    <Brain size='lg' />
    <span className="text-xl font-bold text-blue-900 tracking-tight">Second Brain</span>
  </div>

  <Button onClick={showForm} text='New Folder' dynamicStyle='mb-10 py-2 bg-gray-200 hover:bg-gray-300' type='button' startIcon={<Plus size={18} />} />

  {/* Moved form into this container */}
  <div className="mt-4 space-y-1">
    {titles.map((t) => (
      <NavItem 
        key={t.title} 
to={t.title}
        startIcon={<FolderClosed size={16} />} 
        label={t.title} 
        endIcon2={<Trash size={16} />}
        endIcon1={<Pen size={16} />}
        showEdit={showEdit}
        showDelete={showDelete}
      />
      
    ))}
    
    {/* Form is now part of the list flow */}
    {form && (
      <form className="flex items-center gap-3 px-4 py-3" onSubmit={handleSubmit(createTitle)}>
        <FolderClosed size={20} className="text-blue-500" /> 
        <Input 
          {...register("title", { required: true })} 
          autoFocus 
          className="h-6 w-full text-sm text-black border-none focus:ring-0" 
        />
      </form>
    )}
  </div>
</div>
          

      <span 
        style={{
          fontFamily: "'Varela Round', sans-serif",
          padding: '10px 24px',

          fontSize: '18px',
          fontWeight: 600,
          display: 'inline-block',
          letterSpacing: '0.5px'
        }}
        className='bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-xl mt-auto cursor-pointer'
      >
        Go Plus!
      </span>

<button onClick={() => setProfile(!profile)} className="mt-3 mb-10 px-3 py-2 h-15  hover:bg-gray-200 rounded-xl flex gap-10">
        {/* Profile Section */}
        <div className="flex items-center gap-3  ">
          <Settings/>
          <span>Setting</span>
        <span className='ml-30'>{profile?(<ProfileCard/>):""}</span>
        </div>



      </button>



    </div>
  );
};

// NavItem Sub-component
interface NavItemProps {
  to: string;
  startIcon: React.ReactNode;
  label: string;
  endIcon2:React.ReactNode
  endIcon1:React.ReactNode
  showEdit: () => void;
  showDelete:() => void;
}

const NavItem = ({ to, startIcon, label, endIcon2, endIcon1,showEdit, showDelete }: NavItemProps) => {





return(
  <NavLink 

    
    to={to}
    className={({ isActive }) => 
      `flex min-w-0 items-center gap-3 justify-between px-4 py-3 rounded-xl transition-all duration-200 ${
        isActive 
          ? 'bg-blue-50 text-blue-700 font-semibold' 
          : 'text-blue-500 hover:bg-gray-50 hover:text-blue-900'
      }`
    }
  >

      {({ isActive }) => (
      <>
<div className='flex min-w-0 flex-1 items-center gap-3'>
          <span className="shrink-0">{startIcon}</span>
    <span className="truncate text-sm" title={label}>{label}</span>
</div>

<div className='flex shrink-0 justify-end gap-2'>
        <button className="h-5 w-5 hover:cursor-pointer" aria-label={`Edit ${label}`} onClick={(e) => {
    e.preventDefault(); // NavLink ko navigate karne se roke
    showEdit();
  }}>
        {isActive ? endIcon1 : ''}
      </button>

      <button onClick={(e) => {
    e.preventDefault(); // NavLink ko navigate karne se roke
    showDelete();
  }} className='h-5 w-5 hover:cursor-pointer' aria-label={`Delete ${label}`}>
      {isActive ? endIcon2 : ''}
    </button>



</div>

    </>
  )}
  </NavLink>
)
}

export default Sidebar;
