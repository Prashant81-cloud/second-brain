import { createContext, useState, type ReactNode } from 'react'

export const UserDataContext = createContext<any>(null);

interface UserContextProps{
    children:ReactNode
}

function UserContext({children}:UserContextProps) {

    const [user, setUser] = useState({
        email:" ",
        username:" ",
        fullname:{
            firstname:" ",
            lastname:" "
        }
    })

  return (
    <UserDataContext.Provider value={{user,setUser}} >
{children}
    </UserDataContext.Provider>
  )
}

export default UserContext