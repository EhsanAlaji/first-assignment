import React from 'react'
import m1 from '../../assets/portofilo-image/m1.png'
import m2 from '../../assets/portofilo-image/m2.png'
import m3 from '../../assets/portofilo-image/m3.png'
export default function Protifilo() {
  return (
    <>
    <div className="portfolio">
      <h1 className='text-center text-black '>portfolio component</h1>

      <div className="container mb-3">
        <div className="row g-3">
          <div className="col-sm-6 col-md-4 ">
            <div className="inner w-100 ">
              <img src={m1} alt="" className='w-100 rounded-3    '  data-bs-toggle="modal" data-bs-target="#a1"/>
            </div>
          </div>
              <div className="col-sm-6 col-md-4 ">
            <div className="inner w-100 ">
              <img src={m2} alt="" className='w-100 rounded-3    '  data-bs-toggle="modal" data-bs-target="#a2"/>
            </div>
          </div>
              <div className="col-sm-6 col-md-4 ">
            <div className="inner w-100 ">
              <img src={m3} alt="" className='w-100 rounded-3    '  data-bs-toggle="modal" data-bs-target="#a3"/>
            </div>
          </div>
              <div className="col-sm-6 col-md-4 ">
            <div className="inner w-100 ">
              <img src={m2} alt="" className='w-100 rounded-3    '  data-bs-toggle="modal" data-bs-target="#a2"/>
            </div>
          </div>
              <div className="col-sm-6 col-md-4 ">
            <div className="inner w-100 ">
              <img src={m1} alt="" className='w-100 rounded-3    '  data-bs-toggle="modal" data-bs-target="#a1"/>
            </div>
          </div>
              <div className="col-sm-6 col-md-4 ">
            <div className="inner w-100 ">
              <img src={m3} alt="" className='w-100 rounded-3    '  data-bs-toggle="modal" data-bs-target="#a3"/>
            </div>
          </div>
       
        </div>
      </div>







 
  {/* Modal */}
  <div
    className="modal fade"
    id="a1"
    tabIndex={-1}
    aria-labelledby="exampleModalLabel"
    aria-hidden="true"
    rounded-3
  >
    <div className="modal-dialog ">
      <div className="modal-content bg-transparent ">
        <div className="modal-header ">
      
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          />
        </div>
        <div className="modal-body p-0">
          <img src={m1} alt="" className='w-100' />
        </div>
     
      </div>
    </div>




      </div>
{/* ------------------- */}
        <div
    className="modal fade"
    id="a2"
    tabIndex={-1}
    aria-labelledby="exampleModalLabel"
    aria-hidden="true"
    rounded-3
  >
    <div className="modal-dialog ">
      <div className="modal-content bg-transparent ">
        <div className="modal-header ">
      
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          />
        </div>
        <div className="modal-body p-0">
          <img src={m2} alt="" className='w-100' />
        </div>
     
      </div>
    </div>




      </div>

      {/* -------------------- */}

     <div
    className="modal fade"
    id="a3"
    tabIndex={-1}
    aria-labelledby="exampleModalLabel"
    aria-hidden="true"
    rounded-3
  >
    <div className="modal-dialog ">
      <div className="modal-content bg-transparent ">
        <div className="modal-header ">
      
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          />
        </div>
        <div className="modal-body p-0">
          <img src={m3} alt="" className='w-100' />
        </div>
     
      </div>
    </div>




      </div>

    </div>
    
    </>
  )
}
