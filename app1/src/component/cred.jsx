import React from 'react'

export default function Cred(props) {
    let {update,num}=props;
    let {id,name,price,color,brand,onsale}=props.pro;
    
  return (<>
      <div className='col-md-3 col-lg-3 '>
        <div className="inner bg-light p-3 shadow-sm rounded text-center position-relative">
            <h3 className='fw-bold text-Success'>Product name: {name}</h3>
            <h3 className='fw-bold text-Success'>Product price:{price}</h3>
            <h3 className='fw-bold text-Success'>Product color:{color}</h3>
            <h3 className='fw-bold text-Success'>Product brand:{brand}</h3>
            <h3 className='fw-bold text-Success'> id:{id}</h3>
            <div className='d-flex justify-content-between'>
              <button onClick={()=>{props.deleteProduct(id)}} className='btn me-2 btn-outline-danger '>Delete <i className='fas fa-delete-left'></i></button>
              <button onClick={()=>{update(num)}} className='btn btn-outline-info '>update <i className='fas fa-edit'></i></button>

              
               </div>

        {onsale ?<div className="sale bg-warning top-0 end-0 position-absolute">
        onsale
        </div> : ""}
     
        </div>

    </div>
  </>

  )
}
