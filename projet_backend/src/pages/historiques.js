import React, { useEffect, useState } from 'react';

import {DashboardLayout} from '../composants/Layout';
import { Box } from '@mui/material';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { library } from "@fortawesome/fontawesome-svg-core";
import {fas} from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from 'react-router-dom';
const Historiques = () => {
  
  // const [dataI, setDataI] = useState([]);
  const [lanched, setLanched] = useState(false);
  const navigate=useNavigate()
  const dataInit = [
    { id: 1, iconname: 'user-plus', iconanime:'/wired-outline-49-plus-circle.json', title: 'Création', type:'creation' },
    { id: 2, iconname: 'pen-nib',iconanime:'/wired-outline-35-edit.json', title: 'Modification', type:'modification'  },
    { id: 3, iconname: 'door-open', iconanime:'/wired-outline-1725-exit-sign.json',title: 'Départs', type:'departs'   },
    { id: 4,iconname: 'key', iconanime:'/wired-outline-946-equity-security.json',title: 'Mot de passe', type:'mot de passe'   },
    //length
    { id: 5, iconname: 'user-group',iconanime:'/wired-outline-950-attract-customers.json', title: 'Dupliqués', type:'dupliques'  },
    { id: 6,iconname: 'bed', iconanime:'/wired-outline-942-driving-person-sleepy.json',title: 'Dormants', type:'dormants'  },
    { id: 7, iconname: 'toggle-off',iconanime:'/wired-outline-1021-rules.json', title: 'Création-Désactivation', type:'créé-désactivé'  },
    { id: 8,iconname: 'user-xmark', iconanime:'/wired-outline-50-minus-circle.json',title: 'Inactifs', type:'inactifs'  },
    { id: 9,iconname: 'toggle-on', iconanime:'/wired-outline-1021-rules.json',title: 'Désactivation-Réactivation', type:'desactive-reactive'  },
    { id: 10,iconname: 'cubes', iconanime:'/wired-outline-69-eye.json',title: 'Tout', type:'tout'  },
    
    // ...
  ];
  

  library.add(fas) 
// const IconComponent=({iconName})=>{
//     const icon = iconName ? ['fas',iconName]:null;
//     return icon ? <FontAwesomeIcon icon={iconName}  color='#FF7900' size='2xl' /> : null;
// // return <FontAwesomeIcon icon={iconName}/> ;
// }
const AnimCon=({iconanime})=>{
  return (
    <lord-icon
        loading="lazy"
        trigger="hover"
        stroke='80'
        src={iconanime}
        style={{  width: '75px', height: '75px',}}
      ></lord-icon>
  )
}

const handleIconClick = async(iconname,type,title) => {
  setLanched(true)  
  const response = await fetch('/gethistorique', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + localStorage.getItem('access_token') },
    body: JSON.stringify({type:type})
  });
  if(response.status==401){
    navigate('/signin')
  }
  if (response.ok) {
    const data = await response.json();
    // setDataI(Object.values(data))
    // console.log(dataI)
    navigate(`/historiques/${type}`,{ state: {data:Object.values(data),iconname:iconname,title:"Historiques".concat(" : ",title)}});
    setLanched(false)
  } else {
    console.log('Failed.....')
    setLanched(false)
  }

  
  
    // navigate(`/historique/${type}`,{ state: data});
 
  
};
  return (
    <DashboardLayout>
      {/* <div className='flex  flex-wrap w-full'>
        <div className='w-1/4  border-2 border-orange-500 rounded'><h2>Création</h2></div>
        <div className='w-1/4  border-2 border-orange-500 rounded'><h2>Création</h2></div>
        <div className='w-1/4  border-2 border-orange-500 rounded'><h2>Création</h2></div>
        <div className='w-1/4  border-2 border-orange-500 rounded'><h2>Création</h2></div>

        
      </div> */}
      <div className="inline-block mx-auto">
      <div className="grid grid-cols-5 mt-20">
        {dataInit.map((content, index) => (
          <div key={index} onClick={() => handleIconClick(content.iconname,content.type,content.title)} className="flex  flex-col items-center justify-center p-3 cursor-pointer  m-1 rounded border-orange-500 border-4 justify-center items-center hover:bg-orange-200" >
            {/* <IconComponent iconName={content.iconname} className='m-2'/> */}
            <AnimCon iconanime={content.iconanime}/>
            <div className="p-2  text-xl font-bold text-orange-500">{content.title}</div>
            
          </div>
        ))}
      </div>
    </div>
      
    </DashboardLayout>
  )
}

export default Historiques;