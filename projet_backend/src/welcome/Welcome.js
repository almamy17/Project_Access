import React, { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import LogoutButton from '../composants/LogoutButton';
import axios from 'axios';
// import Sidebar from '../composants/Sidebar';
// import './Welcome.css';
// import Sidebar from '../composants/Sidebar';
import { DashboardLayout } from '../composants/Layout';



const Welcome = () => {
    const [data, setdata]=useState('')
    // const [link, setlink]=useState('')
    
        useEffect(() => {
            const loader = async () => {
              try {
                const response = await axios.get('/info_user'); // Assurez-vous d'ajuster l'URL en fonction de votre API Flask
                setdata(response.data);
                
              } catch (error) {
                console.error('Erreur lors de la récupération du nom d\'utilisateur :', error);
              }
            };
        
            loader();
            // setlink(`/change_password/${data.auth_id}`)
          }, []);
   
    return (
        <div >
         
          {/* <header>
            
              <nav>
              <ul>
                  <li>
                    
                  <Link to={`/change_password/${data.auth_id}`}>modifier mot de passe</Link>
                  </li>
                  <li>
                  <LogoutButton/>
                  </li>
              </ul>
              </nav>
          </header> */}
          <DashboardLayout/>
          <main>
           
          </main>
        </div>
    );
};

export default Welcome;
