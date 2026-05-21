import React from 'react';
import { useNavigate } from 'react-router-dom';


const LogoutButton = () => {
    const navigate = useNavigate()
    const handleLogout = async () => {    
        const response = await fetch('/logout');
        if (response.ok) {
            const data=await response.json();
            if(data.message==='succes')navigate(data.next_step)                       
        }else{
            console.log('Erreur lors de la déconnexion...')
        }
    };

  return (
    <button onClick={handleLogout}>Déconnexion</button>
  );
};

export default LogoutButton;