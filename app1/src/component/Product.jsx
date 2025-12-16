import React, { useState } from 'react'
import Cred from './cred'


export default function Product() {



    let [products,setproduct]=useState([{id:12,name:"Laptop",price:45000,color:"blue",brand:"Dell",onsale:false}
       , {id:13,name:"samsung",price:12000,color:"red",brand:"a55",onsale:true}
       ,{id:14,name:"oppo",price:45000,color:"gold",brand:"r22",onsale:false}
       ,{id:15,name:"iphone",price:18000,color:"Silver",brand:"17pro",onsale:true}
           , {id:16,name:"samsung",price:12000,color:"red",brand:"a55",onsale:true}
       ,{id:17,name:"oppo",price:45000,color:"gold",brand:"r22",onsale:false}
       ,{id:18,name:"iphone",price:18000,color:"Silver",brand:"17pro",onsale:false}
    ]

    )

    function updateProduct(id){
    let newProduct=structuredClone(products);
    newProduct[id].price+=100;
    setproduct(newProduct);
    }
function deleteProduct(id){
    console.log(id);

    let newProduct=structuredClone(products);
    let n=newProduct.filter((value)=>{

        return value.id!==id;
    })

    setproduct(n);
}
    
  return (
<>
<div className="container mt-4">
    <div className="row ">
{products.map((x ,index)=><Cred deleteProduct={deleteProduct} update={updateProduct} pro={x} num={index}/>)}
    </div>
</div>


          </>
  )
}
