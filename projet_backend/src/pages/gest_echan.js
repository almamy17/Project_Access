import React, { useEffect, useState } from 'react';

import {DashboardLayout} from '../composants/Layout';
import TableGridSechan from '../composants/Tables/TableSechan';
const GestionEchan = () => {
  const [data, setData] = useState([]);
  
    
      useEffect(() => {
        // Fonction asynchrone
        async function fetchData() {
          try {
            const response = await fetch('/strag_echan/liste', {
              method: 'GET',
              headers: { 'Content-Type': 'application/json' ,'Authorization': 'Bearer ' + localStorage.getItem('access_token') },
              // body: JSON.stringify({ iduser: check_log.auth_id})
            });
            const data = await response.json();
            setData(data); // Mettre à jour l'état après avoir reçu les données
          } catch (error) {
            console.error('Error fetching data:', error);
          }
        }
    
        fetchData(); // Appeler la fonction asynchrone dans useEffect
      }, []); 
    

    const style_button={
        marginTop:'15px',
        color:'black',
        background:'#FF7900',
        border:'None',
        height:'40px',
        fontWeight:'600',
        fontSize:'25px',
        padding:'5px'
    }
    // const style_message={
    //     fontSize:"15px",
    //     color:'red',
    //     magin:'initial',
    //     fontWeight:'initial',
    //     maxWidth:'250px',
       
    // }
  
  return (
    <DashboardLayout>
      {<TableGridSechan data={data}/>}
    </DashboardLayout>
  )
}

export default GestionEchan;