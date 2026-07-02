import { Route, Routes } from "react-router-dom"
import Signup from "../pages/Signup"
import Home from "../pages/Home"
import Signin from "../pages/Signin"
import UserProtectWrapper from "../pages/UserProtectWrapper"

import ViewContent from "../pages/ViewContent"
import App from "../pages/App"
import ViewLinkContent from "../pages/ViewLinkContent"
import LinkApp from "../pages/LinkApp"



function AppRoutes() {
  return (

    <Routes >
        <Route path="/signup" element={<Signup/>}  />
        <Route path="/signin" element={<Signin/>}  />
        <Route path="/" element={<Home/>} />

        <Route path="/app" element={<UserProtectWrapper>
          <App/>
        </UserProtectWrapper>} >

<Route path=":title" element={<ViewContent/>}/>


      </Route>

        <Route path="/app" element={<LinkApp/>} >

<Route path=":title/:hashTitleId" element={<ViewLinkContent/>}/>


      </Route>

    </Routes>
  )
}


export default AppRoutes