import api from '../utils/api'
import  { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { APP_BACKEND_URL } from '../config'
import Card from '../components/Card'



  interface FolderItems {
  heading:string, 
  link:string, 
  type:string,
  description:string
  }

function ViewContent() {

const [content, setContent] = useState<FolderItems[]>([])
const {title} = useParams<{title:string}>();


async function getContent(){

  try {
  const res = await api.get(`${APP_BACKEND_URL}/${title}/getContent`,{
      headers:{Authorization:`Bearer ${localStorage.getItem("token")}`}
    })
    setContent(res.data.contentArray);


  } catch (error) {
    
  } finally{

  }

}

  
useEffect(() => {

  getContent();

  const interval = setInterval(() => {
  getContent();
  }, 5000)

  return(() => {
    clearInterval(interval)

  })

},[title])


  return (
<div className="p-6 pt-24 top-0 right-0 w-[80%] z-10 absolute bg-[#F8F9FE]">
  {/* The columns-xs property creates a masonry effect automatically */}
  <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-3 gap-6 space-y-6">
    {content.map((item, index) => (
      <div key={index} className="break-inside-avoid">
        <Card
          heading={item.heading}
          link={item.link}
          type={item.type}
          description={item.description}
        />
      </div>
    ))}
  </div>
</div>
  )
}

export default ViewContent
