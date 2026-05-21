import React, { useState } from 'react';

import {DashboardLayout} from '../composants/Layout';
import { useDispatch, useSelector } from 'react-redux';
import { format } from 'date-fns';
import { useLocation, useNavigate } from "react-router-dom";
import TableGridCreation from '../composants/Tables/TableCreation';
import TableMDP from '../composants/Tables/TableMDP';
import TableGridCrééDesac from '../composants/Tables/TableCrééDesac';
import TableGridDeparts from '../composants/Tables/TableDeparts';
import TableGridDesacReac from '../composants/Tables/TableDesacReac';
import TableGridDormants from '../composants/Tables/TableDormants';
import TableGridDupliques from '../composants/Tables/TableDupliques';
import TableGridInactifs from '../composants/Tables/TableInactifs';
import TableGridModification from '../composants/Tables/TableModification';
import TableGridDeparts2 from '../composants/Tables/TableDepart2';
import TableGridDupliques2 from '../composants/Tables/TableDupliques2';
import { Textarea, ThemeProvider } from '@mui/joy';
import { horizontal, theme, vertical } from '../composants/constantes';
import { Alert, Snackbar } from '@mui/material';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleLeft, faRotate } from '@fortawesome/free-solid-svg-icons';

const HistoriquesDetails = (props) => {

    const user = useSelector((state) => state.userState.state)
    const uploader = useSelector((state) => state.uploaderState.uploader);
    const matcher = useSelector((state) => state.matcherState.matcher);
    const dispatch = useDispatch()
    const location=useLocation()
    const controlData = location.state.data;
    const [comment,setcomment]=useState("")
    const[showAlertSucces,setShowAlertSucces]=useState(false)
    const[showAlertError,setShowAlertError]=useState(false)
    const[lanched,setLanched]=useState(false)
    const navigate =useNavigate()
   

    const getCouche = (num) => {
        switch (num) {
          case 1: {
            return 'APP'
          }
          case 2: {
            return 'BD'
          }
          case 3: {
            return 'OS'
          }
          default:
            return ''
        }
    }
    const goBack = () => { window.history.back() }
    const formatDate=(dateString)=>{
        const parsedDate = new Date(dateString);
        const formattedDate = format(parsedDate, 'dd/MM/yyyy');
        return formattedDate
    }
    const formatBytes = (bytes) => {
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        if (bytes === 0) return '0 Byte';
        const i = Math.floor(Math.log(bytes) / Math.log(1024));
        return `${parseFloat((bytes / Math.pow(1024, i)).toFixed(2))} ${sizes[i]}`;
      };

    const tableur=(type, population,echan)=>{ 
        switch (type){
            case 'creation':
                return (<TableGridCreation data={population} echan={echan}/>) 
            case 'modification':
                return(<TableGridModification data={population} />)
            case 'inactifs':
                return(<TableGridInactifs data={population} />)      
            case 'dupliqué':
                return(<TableGridDupliques2 population={population}/>)
            case 'dormants':
                return(<TableGridDormants data={population} />)
            case 'desactive-reactive':
                return(<TableGridDesacReac data={population} />)
            case 'departs':
                return(<TableGridDeparts2 population={population}/>)
            case 'créé-désactivé':
                return(<TableGridCrééDesac data={population[0]} />)
            case 'mot de passe':
                return(<TableMDP data={population[0]} />)
        }
    }
    return (
        <DashboardLayout>
            <div className='flex flex-row justify-center items-center '>
            <h2 className=' flex justify-center items-center text-orange-500 text-2xl mr-3'>{controlData ? getCouche(controlData.couche) : "-"}</h2>
            <h2 className=' flex justify-center items-center text-orange-500 text-2xl mr-3'>{controlData ? controlData.filename : "-" }</h2>
            </div>
            <div className='flex flex-row  justify-center items-center'>
                <h2>Début :</h2>
                <div className='border-orange-500 border-2 rounded mr-5 ml-2 p-1'>{controlData ?formatDate(controlData.datedebut):'-'}</div>
                <h2>Fin :</h2>
                <div className='border-orange-500 border-2 rounded ml-2 p-1'>{controlData ?formatDate(controlData.datefin):"-"}</div>
            </div>
            <div className="flex flex-row items-center mt-4 mb-4 w-full">
                <hr className="flex-grow border-t border-orange-500 mr-4" />
                <h1 className="text-orange-500 text-2xl font-bold">RESULTATS</h1>
                <hr className="flex-grow border-t border-orange-500 ml-4" />
            </div>
            {tableur(controlData.type,controlData.population,controlData.echantillonnage,)}
            
            <div className='flex flex-row itemms-center justify-center'>
        <button onClick={goBack} className=" flex items-center justify-center bg-orange-500 h-10 w-30 text-2xl font-semibold mt-3 text-white p-2 m-2 rounded-md">
        <FontAwesomeIcon icon={faCircleLeft} style={{color: "#fff", margin:"2px"}} />
          Retour
        </button>
       
        <ThemeProvider theme={theme}>
          <Snackbar open={showAlertSucces} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} autoHideDuration={4000} onClose={() => { setShowAlertSucces(false) }}>
            <Alert severity="success" color="primary"  variant='filled' sx={{color:'white'}} onClose={() => { setShowAlertSucces(false) }}>
              <strong>Action effectué</strong>
          </Alert>
          </Snackbar>
      </ThemeProvider>
      <Snackbar open={showAlertError} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} autoHideDuration={4000} onClose={() => { setShowAlertError(false) }}>
            <Alert severity="error" color="error"  variant='filled' sx={{color:'white'}} onClose={() => { setShowAlertError(false) }}>
              <strong>Echec!</strong>
            </Alert>
      </Snackbar>
      </div>
        
        </DashboardLayout>
    )
}

export default HistoriquesDetails;