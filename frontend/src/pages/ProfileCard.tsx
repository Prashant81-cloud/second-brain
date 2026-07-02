import  { useContext, useState} from 'react';
import { 
  User,
  LogOut,

} from 'lucide-react';
import { UserDataContext } from '../context/UserContext';
import Button from '../components/Button';
import { BACKEND_URL } from '../config';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const logOutUrl = `${BACKEND_URL}/logout`



const ProfileCard = () => {


  const {user} = useContext(UserDataContext)
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  if(!user){
    navigate('/');
    return;
  }

  const  onClick = async() => {
    setLoading(true);
  const token = localStorage.getItem('token')

    if(!token){
      navigate('/')
      return;
    }
try {
  const res = await axios.post(logOutUrl,{},{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  if(res.status === 200){
    localStorage.removeItem('token');
    
    navigate('/');
  }
} catch (error) {
  console.log(error);
  setLoading(false)
}finally{
    setLoading(false);
}
  }

  console.log(user)


  return (
    <div className="w-[350px] bg-white rounded-3xl border border-gray-200 shadow-sm p-5 font-sans">
      
      {/* Header Section */}
      <div className="flex items-center gap-4 mb-6">
        {/* Avatar Placeholder */}
        <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center overflow-hidden shrink-0">
          <User className="w-10 h-10 text-white translate-y-2" fill="currentColor" />
        </div>
        <div className="flex flex-col">
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">{user?.fullname?.firstname}
            <span className='ml-1'>{user?.fullname?.lastname}</span>
          </h2>
          <p className="text-indigo-700 text-sm font-medium leading-tight mt-1">
            {user?.username}
          </p>
          <p className="text-indigo-700 text-sm font-medium leading-tight mt-1">
            {user?.email}
          </p>
        </div>
      </div>

      {/* Grid Menu Section */}


      {/* List Menu Section */}
      <div className="flex flex-col gap-1">

        <Button text='Sign Out' type='button'  startIcon={<LogOut className="w-5 h-5" />} loading={loading} onClick={onClick} />
      </div>

    </div>
  );
};

// Sub-components with TypeScript types applied




export default ProfileCard;