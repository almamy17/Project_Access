import React, { useEffect, useState } from 'react';

import {DashboardLayout} from '../composants/Layout';
import TableGridValidation from '../composants/Tables/TableValidation';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';



const Validation = () => {

  const [data, setData] = useState([]);
  const user = useSelector((state) => state.userState.user)
  const navigate=useNavigate()
  
    useEffect(() => {
      // Fonction asynchrone
      async function fetchData() {
        try {
          const response = await fetch('/validation', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json','Authorization': 'Bearer ' + localStorage.getItem('access_token')  },
            body: JSON.stringify({ iduser: user.auth_id})
          });
          if(response.status==401){
            navigate('/signin')
          }
          const data = await response.json();
          setData(Object.values(data)); // Mettre à jour l'état après avoir reçu les données
        } catch (error) {
          console.error('Error fetching data:', error);
        }
      }
  
      fetchData(); // Appeler la fonction asynchrone dans useEffect
    }, []); //
    
    
  return (
    <DashboardLayout>
      
     {<TableGridValidation data={data}/>}
    </DashboardLayout>
  )
}

export default Validation;