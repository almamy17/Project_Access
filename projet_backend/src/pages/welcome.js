import React from 'react';
import {DashboardLayout} from '../composants/Layout';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import lottie from 'lottie-web';
import { defineElement } from 'lord-icon-element';

defineElement(lottie.loadAnimation);
const Welcome = () => {
  const user = useSelector((state)=>state.userState.user)
  if (!user) {
    // Rediriger l'utilisateur vers la page de connexion s'il n'est pas connecté
    return <Navigate to="/signin" />;
  }
  return (
    <DashboardLayout>
      <div className='flex  flex-col items-center mt-10 pt-20  pb-2'>
        <h1 className='text-orange-500 text-5xl font-extrabold'>AccessCheck</h1>
        <h2 className='text-3xl'>Bienvenue <strong>{user.name}</strong> sur la plateforme</h2>
        <h2 className='text-4xl font-semibold'>AccessCheck</h2>
        {/* <img src="/system-outline-41-home.json" alt="trash GIF" style={{width:75,height:75}}/> */}
            <lord-icon
        loading="lazy"
        trigger="loop"
        // state="loop-spin"
        src="/system-outline-41-home.json"
        style={{  width: '100px', height: '100px',}}
      ></lord-icon>
        </div>
        <div style={{display:'flex',flexDirection:'row',flex:1, justifyContent:'space-between'}}>
        <lord-icon
        loading="lazy"
        trigger="loop"
        src="/wired-outline-1103-confetti.json"
        style={{  width: '300px', height: '280px',}}
      ></lord-icon>
        <lord-icon
        loading="lazy"
        trigger="loop"
        src="/wired-outline-1103-confetti.json"
        style={{  width: '300px', height: '280px', transform: 'scaleX(-1)'}}
      ></lord-icon>
          {/* <img src="/wired-outline-1103-confetti.svg" alt="wl svg"   style={{  width: '300px', height: '300px', margin: '1px' }}/>
          <img src="/wired-outline-1103-confetti.svg" alt="wl svg"  style={{ width: '300px', height: '300px', margin: '1px', transform: 'scaleX(-1)', }}/> */}
        </div>
     
    </DashboardLayout>
  )
}

export default Welcome;