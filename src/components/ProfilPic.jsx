import React from 'react'
import myPic from "../../public/myPic.jpg"
import { FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

function ProfilPic() {
  return (
    <div className='w-79.25 h-195 bg-gray-950 mx-auto rounded-md'>
      <img className='w-79.25 h-79.25 object-cover rounded-t-md' src={myPic} alt='my own picture'/>
{/* Title component */}
      <div className="title-component w-79.25 h-99.75 ">
        <h1 className='text-white font-bold text-[25px] text-center mt-6.25'>Fassou Mathias Kolie</h1>
        <span className='text-yellow-600  text-center block text-xl font-extralight'>Frontend Developer</span>
        <a className='text-white text-center block p-2 hover:underline transition' href='https://mein-portfolio-dev.netlify.app/'>View Portfolio</a>

{/* Networking component */}
        <div className='flex justify-center items-center text-center'>
            
    <a className='flex items-center justify-center gap-2 text-black bg-white w-28.75 h-8.5 rounded-md' href="https://mail.google.com"><MdEmail />Email</a>

    <a className='flex items-center justify-center gap-2 text-white bg-blue-500 hover:bg-blue-400 ml-5 w-28.75 h-8.5 rounded-md' href="https://www.linkedin.com"><FaLinkedin/>LinkedIn</a>
</div>

{/* About component */}
<div className='text-white mt-6 px-8'>
    <h1 className='mb-2'>About</h1>
    <p className='text-xs text-justify '>I am a frontend developer with a particular interest in making things simple and automating daily tasks. I try to keep up with security and best practices, and am always looking for new things to learn.</p>
</div>

{/* Interests component */}
<div className='text-white mt-6 px-8'>
    <h1 className='mb-2'>Interests</h1>
    <p className='text-xs text-justify '>Food expert. Music scholar. Reader. Internet fanatic. Bacon buff. Entrepreneur. Travel geek. Pop culture ninja. Coffee fanatic.</p>
</div>
      </div>


    </div>
  )
}

export default ProfilPic