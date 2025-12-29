import './App.css'
import { useState,useEffect } from 'react';
import {useDispatch} from 'react-redux'
import authService from './appwrite/auth.js';
import { login, logout } from './store/authSlice.js'
import {Header } from './component/index.js';
import { Footer }  from './component/index.js';
import {Outlet} from 'react-router-dom'


function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  // useEffect(()=>{
  //   authService.getCurrentUser()
  //   .then((userData) => {
  //     if (userData) {
  //       dispatch(login({userData}));
  //     }else{
  //       dispatch(logout())
  //     }
  //   })
  //   .finally(()=> setLoading(false));
  // },[])

  useEffect(() => {
  const checkAuth = async () => {
    try {
      const user = await authService.getCurrentUser();
      console.log(user || "user not found in app.jsx");
      
      if (user) {
        dispatch(login(user));
      } else {
        dispatch(logout());
      }
    } catch (err) {
      dispatch(logout());
    } finally {
      console.log("successfulllllll");
      
      setLoading(false); // ✅ THIS UNBLOCKS 66%
    }
  };

  checkAuth();
  if(checkAuth())console.log("trueee authentication");
  
}, []);


  return !loading ? (
  <div className='min-h-screen flex flex-wrap content-between bg-gray-400'>
    <div className='w-full block'>
      
       <Header/>
       <main>
        TODO:  <Outlet />
       </main>
       <Footer/>
    </div>

  </div>
   ) : null
  
}

export default App