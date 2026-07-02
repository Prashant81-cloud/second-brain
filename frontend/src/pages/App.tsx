import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar"; // Adjust path as needed
import Navbar from "../components/Navbar";
import EditTitle from "../components/EditTitle";
import { useState } from "react";
import DeleteTitle from "../components/DeleteTitle";
import ShareLink from "../components/ShareLink";







function App() {


  const [edit, setEdit] = useState(false)
  const [deleteTitle, setDeleteTitle] = useState(false)
  const [shareLink, setShareLink] = useState(false)

const  showEdit = () => {
setEdit(!edit)
}

const showDelete = () => {
setDeleteTitle(!deleteTitle);
}

const showShareLink = () => {
setShareLink(!shareLink);
}


  return (
    <div className="flex min-h-screen">
      {/* 1. Sidebar takes up fixed width on the left */}
    <aside className="w-72 fixed inset-y-0 left-0">
        <Sidebar showDelete={showDelete}  showEdit={showEdit} />
    </aside>

      {/* 2. Main content area takes up the rest of the width */}
    <div className="ml-72 flex-1 flex flex-col">

        <header className="sticky top-0 z-50">
            <Navbar showShareLink={showShareLink}  title="All Notes" />
        </header>

        <main className="flex-1 bg-[#F8F9FE] p-8 pt-24">
            <Outlet />
            {edit && <EditTitle    showEdit={showEdit}  />}
            {deleteTitle && <DeleteTitle  showDelete={showDelete}  />}
            {shareLink && <ShareLink  showShareLink={showShareLink}  />}


        </main>

    </div>
    </div>
  );
}

export default App;