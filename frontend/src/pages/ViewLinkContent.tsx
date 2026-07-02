import axios from 'axios'
import  { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { APP_BACKEND_URL } from '../config'
import Card from '../components/Card'
import LinkCard from '../components/LinkCard'



  interface FolderItems {
  heading:string, 
  link:string, 
  type:string,
  description:string
  }

function ViewLinkContent() {

const [content, setContent] = useState<FolderItems[]>([])
const {title} = useParams<{title:string}>();
const {hashTitleId} = useParams<{hashTitleId:string}>();


async function getContent(){

  try {
  const res = await axios.get(`${APP_BACKEND_URL}/${title}/${hashTitleId}/getLinkContent`)
  console.log(res.data)
    if(res.status === 200){
        setContent(res.data.contentArray);
    }
  } catch (error:any) {
    console.log(error.response)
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
<div className=" ">
  {/* The columns-xs property creates a masonry effect automatically */}
  <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
    {content.map((item, index) => (
      <div key={index} className="break-inside-avoid">
        <LinkCard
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

export default ViewLinkContent