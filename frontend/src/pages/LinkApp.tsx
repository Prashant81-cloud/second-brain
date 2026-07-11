import { Outlet } from "react-router-dom";
import { useState } from "react";
import LinkNavbar from "../components/LinkNavbar";
import CreateLinkContent from "../components/CreateLinkContent";







function LinkApp() {




    const [createContent, setCreateContent] = useState(false)




const showCreateContent = () => {
setCreateContent(!createContent);
}

  return (
    <div className="flex min-h-screen">

    <div className=" flex-1 flex flex-col">

        <header className="sticky top-0 ">
            <LinkNavbar showCreateContent={showCreateContent}   heading="All Notes" />
        </header>

        <main className="flex-1 bg-[#F8F9FE] p-8 ">
            <Outlet />
            {createContent && <CreateLinkContent showCreateContent={showCreateContent} />}

        </main>

    </div>
    </div>
  );
}

export default LinkApp;