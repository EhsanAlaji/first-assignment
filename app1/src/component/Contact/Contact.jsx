import React from 'react'

export default function Contact() {
  return (
    <>
    
<div className="contact">
  <h1 className="text-center text-black">
    Contact Section
  </h1>

  <div className="form w-50 mx-auto">
    <input type="text"  className='form-control border-0 border-bottom-1 mb-5 border-black' placeholder='User Name'/>
    <input type="text"  className='form-control border-0 border-bottom-1 mb-5 border-black' placeholder='User Age'/>
    <input type="password"  className='form-control border-0 border-bottom-1 mb-5 border-black' placeholder='User Email'/>
    <input type="email"  className='form-control border-0 border-bottom-1 mb-5 border-black' placeholder='User password'/>

    <button className='btn btn-success m-2'>Send Message</button>
  </div>
</div>
    </>
  )
}
