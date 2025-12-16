import React from 'react'

export default function Footer() {
  return (
    <>
    
    <div className="container-flude p-3 text-white  footer w-100">
      <div className="row">
        <div className="col-md-6 col-lg-4">
          <div className="inner">
            <h3>Location</h3>
            <p>2215 John Daniel Drive</p>
            <p>Clark, MO 65243</p>
          </div>
        </div>
          <div className="col-md-6 col-lg-4">
          <div className="inner">
            <h3 className='h2 text-center'>AROUND THE WEB</h3>
            <div className="icons d-flex justify-content-center align-items-center gap-4 text-white">
              <div className="f i">
                <i class="fa-brands fa-facebook"></i>
              </div>
               <div className="t i">
                <i class="fa-brands fa-twitter"></i>
              </div>
               <div className="i i">
                <i class="fa-brands fa-linkedin-in"></i>
              </div>
                <div className="i i">
                <i class="fa-solid fa-globe"></i>
              </div>
            </div>
          </div>
        </div>
          <div className="col-md-6 col-lg-4">
          <div className="inner">
            <h3>ABOUT FREELANCER</h3>
            <p>Freelance is a free to use, licensed</p>
            <p>Bootstrap theme created by Route</p>
          </div>
        </div>
       
      </div>
      
    </div>
     <div className="underfooter p-4">
          <p className='text-center text-white'>Copyright © Your Website 2021</p>
        </div>
    </>
  )
}
