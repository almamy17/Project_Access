import React, { useState } from 'react';

import {DashboardLayout} from '../composants/Layout';
import { useDispatch, useSelector } from 'react-redux';
import { format } from 'date-fns';
import { Navigate, useLocation, useNavigate } from "react-router-dom";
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
import { Alert, Button, Dialog, DialogActions, DialogTitle, Snackbar } from '@mui/material';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBan, faCircleCheck, faRotate } from '@fortawesome/free-solid-svg-icons';

const ValidationDetails = () => {

    const user = useSelector((state) => state.userState.user)
    const uploader = useSelector((state) => state.uploaderState.uploader);
    const matcher = useSelector((state) => state.matcherState.matcher);
    const dispatch = useDispatch()
    const location=useLocation()
    const controlData = location.state;
    const [comment,setcomment]=useState("")
    const [open1, setOpen1] = useState(false);
    const [open2, setOpen2] = useState(false);
    const[showAlertSucces,setShowAlertSucces]=useState(false)
    const[showAlertError,setShowAlertError]=useState(false)
    const[lanched,setLanched]=useState(false)
    const navigate =useNavigate()
    
    if (!user) {
      // Rediriger l'utilisateur vers la page de connexion s'il n'est pas connecté
      return <Navigate to="/signin" />;
    }
    const validate=async()=>{
        setLanched(true)  
        const response = await fetch('/postcontrole', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idcontrole: controlData.id,validation:'1', id_resp:user.auth_id,commentaire:comment})
        });

        if (response.ok) {
        const data = await response.json();
        if (data.message==="succes") {
            handleClose1()
            setShowAlertSucces(true)
            goBack()
        }
        } else {
        console.log('Failed.....')
        setShowAlertError(true)
        setLanched(false)
        
        }
    }
    const refuse=async()=>{
        setLanched(true)  
        const response = await fetch('/postcontrole', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idcontrole: controlData.id, validation:'0', id_resp:user.auth_id,commentaire:comment})
        });

        if (response.ok) {
        const data = await response.json();
        if (data.message==="succes") {
            console.log(data.message)
            setShowAlertSucces(true)
            handleClose2()
            goBack()
        }
        } else {
        console.log('Failed.....')
        setShowAlertError(true)
        setLanched(false)
        }
    }
    
   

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
    const handleClickOpen1 = () => {
        setOpen1(true);
      };
    
      const handleClose1 = () => {
        setOpen1(false);
      };
      const handleClickOpen2 = () => {
        setOpen2(true);
      };
    
      const handleClose2 = () => {
        setOpen2(false);
      };
    return (
        <DashboardLayout>
            <div className='flex flex-row justify-center items-center '>
            <h2 className=' flex justify-center items-center text-orange-500 text-2xl mr-3'>{getCouche(controlData.couche)}</h2>
            <h2 className=' flex justify-center items-center text-orange-500 text-2xl mr-3'>{controlData.filename}</h2>
            </div>
            <div className='flex flex-row  justify-center items-center'>
                <h2>Début :</h2>
                <div className='border-orange-500 border-2 rounded mr-5 ml-2 p-1'>{formatDate(controlData.datedebut)}</div>
                <h2>Fin :</h2>
                <div className='border-orange-500 border-2 rounded ml-2 p-1'>{formatDate(controlData.datefin)}</div>
            </div>
            <div className="flex flex-row items-center mt-4 mb-4 w-full">
                <hr className="flex-grow border-t border-orange-500 mr-4" />
                <h1 className="text-orange-500 text-2xl font-bold">RESULTATS</h1>
                <hr className="flex-grow border-t border-orange-500 ml-4" />
            </div>
            {tableur(controlData.type,controlData.population,controlData.echantillonnage,)}
            <div className='flex  justify-center items-center mt-5'>
            <Textarea
                color="neutral"
                minRows={2}
                placeholder="Ajouter des commentaires"
                size="lg"
                variant="outlined"
                defaultValue={controlData.commentaire}
                onChange={e=>setcomment(e.target.value)}
                sx={{
                    width:500,
                    height:'auto'
                }}
                />           
            </div>
            <div className='flex flex-row itemms-center justify-center'>
        <button onClick={goBack} className=" flex items-center justify-center bg-orange-500 h-10 w-30 text-2xl font-semibold mt-3 text-white p-2 m-2 rounded-md">
        <FontAwesomeIcon icon={faRotate} style={{color: "#fff", margin:"2px"}} />
          Retour
        </button>
        <button onClick={handleClickOpen1} className=" flex items-center justify-center bg-green-500 h-10 w-30 text-2xl font-semibold mt-3 text-white p-2 m-2 rounded-md">
        <FontAwesomeIcon icon={faCircleCheck} style={{color: "#fff", margin:"2px"}} />
          Valider
        </button>
        <button onClick={handleClickOpen2} className=" flex items-center justify-center bg-pink-500 h-10 w-30 text-2xl font-semibold mt-3 text-white p-2 m-2 rounded-md">
        <FontAwesomeIcon icon={faBan} style={{color: "#fff", margin:"2px"}} />
          Refuser
        </button>
        {/* <ThemeProvider theme={theme}>
          <Snackbar open={showAlertSucces} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} autoHideDuration={4000} onClose={() => { setShowAlertSucces(false) }}>
            <Alert severity="success" color="error"  variant='filled' sx={{color:'white'}} onClose={() => { setShowAlertSucces(false) }}>
              <strong>Action effectué</strong>
          </Alert>
          </Snackbar>
      </ThemeProvider>
      <Snackbar open={showAlertError} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} autoHideDuration={4000} onClose={() => { setShowAlertError(false) }}>
            <Alert severity="error"  color="error" variant='filled' sx={{color:'white'}} onClose={() => { setShowAlertError(false) }}>
              <strong>Echec!</strong>
            </Alert>
      </Snackbar> */}
      
      <Dialog
        open={open1}
        onClose={handleClose1}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title" sx={{display:'flex',flexDirection:"column",justifyContent:'center',alignItems:'center'}}>
        <lord-icon
        loading="lazy"
        trigger="loop"
        // state="loop-spin"
        src="/wired-outline-37-approve-checked-simple.json"
        style={{  width: '100px', height: '100px',}}
      ></lord-icon>
          {"Êtes-vous sûr de valider le contrôle?"}
        </DialogTitle>
        {/* <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Let Google help apps determine location. This means sending anonymous
            location datato Google, even when no apps are running.
          </DialogContentText>
        </DialogContent> */}
        <DialogActions >
        <Button onClick={validate}
          sx={{
            fontFamily: "Helvetica Neue",
            color:'#FF7900',
            fontWeight:600,
            fontSize:20
          }}
          autoFocus>
            OUI
          </Button>
          <Button onClick={handleClose1}
          sx={{
            fontFamily: "Helvetica Neue",
            color:'#FF7900',
            fontWeight:600,
            fontSize:20
          }}
          >NON</Button>
          
        </DialogActions>
      </Dialog>
      <Dialog
        open={open2}
        onClose={handleClose2}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title" sx={{display:'flex',flexDirection:"column",justifyContent:'center',alignItems:'center'}}>
        <lord-icon
        loading="lazy"
        trigger="loop"
        // state="loop-spin"
        src="/wired-outline-1738-no-entry.json"
        style={{  width: '100px', height: '100px',}}
      ></lord-icon>
          {"Êtes-vous sûr de refuser le contrôle?"}
        </DialogTitle>
        {/* <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Let Google help apps determine location. This means sending anonymous
            location data to Google, even when no apps are running.
          </DialogContentText>
        </DialogContent> */}
        <DialogActions>
        <Button onClick={refuse}
           sx={{
            fontFamily: "Helvetica Neue",
            color:'#FF7900',
            fontWeight:600,
            fontSize:20
          }}
           autoFocus>
            OUI
          </Button>
          <Button onClick={handleClose2}
           sx={{
            fontFamily: "Helvetica Neue",
            color:'#FF7900',
            fontWeight:600,
            fontSize:20
          }}
          >NON</Button>
         
        </DialogActions>
      </Dialog>
      </div>
        
        </DashboardLayout>
    )
}

export default ValidationDetails;