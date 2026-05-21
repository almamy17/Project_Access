import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { library } from "@fortawesome/fontawesome-svg-core";
import {fas} from "@fortawesome/free-solid-svg-icons";
import { useLocation } from 'react-router-dom';
import { Avatar, Chip } from '@mui/material';
import { stringAvatar } from './PhotoProfil';
import AccountMenu from './AccountMenu';
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


library.add(fas) 
const IconComponent=({iconName})=>{
    const icon = iconName ? ['fas',iconName]:null;
    return icon ? <FontAwesomeIcon icon={iconName}/> : null;
// return <FontAwesomeIcon icon={iconName}/> ;
}



export default function Header(props){
    return(
        <header className="flex items-center justify-between  py-2 px-8">
            <div className='flex flex-row flex items-center '>
                <IconComponent iconName={props.iconname} color='#FF7900' size='xl' className=' mt-1'/>
                {/* <FontAwesomeIcon icon={props.icon} color='#FF7900' size='xl' className='mt-1'/> */}
                <h1 className="text-black text-2xl ml-3 font-bold">{props.title}</h1>
            </div>
            <div className="flex items-center">
                {/* <h2 className='mr-2'>{props.username}</h2> */}
            {/* <div className="w-12 h-12  rounded-full overflow-hidden">
                <img className="w-full h-full object-cover" src={props.img} alt="Photo de profil" />
                
                
            </div> */}
            {/* <Chip avatar={<Avatar {...stringAvatar(props.username)} />} label={props.username} variant="outlined" clickable /> */}
            {props.username && props.id && <AccountMenu username={props.username} id={props.id}/>}
            </div>
        </header>
    )
}