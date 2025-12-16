 
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Home from './component/Home/Home'
import { About } from './component/About/About'
import Product from './component/Product'

import {createBrowserRouter, RouterProvider} from 'react-router-dom';
import Contact from './component/Contact/Contact';
import Layout from './component/Layout/Layout';
import NotFound from './component/NotFound/NotFound';
import Protifilo from './component/protifilo/protifilo';
import StartFramework from './component/StartFramework/StartFramework';

let x=createBrowserRouter([
  {path:"",element:<Layout/> , children:[

    {path:"/",element:<StartFramework/>},
    {path:"About",element:<About/>},
    {path:"Contact",element:<Contact/>},
    
    {path:"*",element:<NotFound/>},
    {path:"protifilo",element:<Protifilo/>},
  ]}
])
function App() {
  


  return (
   <>
   
   
 
  <RouterProvider router={x}/>

   
   </>
  )
}

export default App
