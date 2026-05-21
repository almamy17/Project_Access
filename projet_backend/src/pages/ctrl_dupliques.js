import React, { useState } from 'react';

import { DashboardLayout } from '../composants/Layout';
import { useLocation, useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useDispatch, useSelector } from 'react-redux';
import TableGrid from '../composants/Tables/TableCreation';
import CircularProgress from '@mui/material/CircularProgress';
import { Alert, AlertTitle, Snackbar, ThemeProvider, createTheme } from '@mui/material';
import { theme } from '../composants/constantes';
import TableGridCreation from '../composants/Tables/TableCreation';
import TableGridModification from '../composants/Tables/TableModification';
import TableGridDeparts from '../composants/Tables/TableDeparts';
import TableGridDupliques from '../composants/Tables/TableDupliques';
import { faCircleLeft, faCirclePlay, faFloppyDisk, faRotate } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const Dupliques = () => {
  const location = useLocation()
  const user = useSelector((state) => state.userState.user)
  const uploader = useSelector((state) => state.uploaderState.uploader);
  const matcher = useSelector((state) => state.matcherState.matcher);
  const dispatch = useDispatch()
  const navigate=useNavigate()
  const [selectedDateDebut, setSelectedDateDebut] = useState(null);
  const [selectedDateFin, setSelectedDateFin] = useState(null);
  const [population, setPopulation] = useState(null)
  const [userLogins, setUserLogins] = useState(null)
  const [loginUsers, setLoginUsers] = useState(null)
  const [idemName, setIdemName] = useState(null)
  const [lanched, setLanched] = useState(false)
  const [showAlert, setShowAlert] = useState(false)
  const [saveAlertSuccess, setSaveAlertSuccess] = useState(false)
  const [saveAlertError, setSaveAlertError] = useState(false)
  const [showAlertPsr, setShowAlertPsr] = useState(false)
  const [resultAll, setResultAll] = useState(null)
  const [showError, setShowError] = useState(false)
  const [msgError, setMsgError] = useState(false)
  const { horizontal, vertical } = { vertical: 'bottom', horizontal: 'right', }
  const getCouche = (num) => {
    switch (num) {
      case '1': {
        return 'APP'
      }
      case '2': {
        return 'BD'
      }
      case '3': {
        return 'OS'
      }
      default:
        return ''
    }
  }
  // if (!selectedDateDebut && !selectedDateFin) {
  //   // const data = { dateDebut: selectedDateDebut.toLocaleDateString('fr'), dateFin: selectedDateFin.toLocaleDateString('fr') }
  //   // dispatch(psr_a(data))
  //   setShowAlertPsr(true)

  // }
  const controle = async () => {
    setShowAlert(true)
    if (uploader) {
    
      setLanched(true)
      const response = await fetch('/dupliques', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + localStorage.getItem('access_token')  },
        body: JSON.stringify({ feuilles:matcher.feuilles, colonnes:matcher.colonnes,couche: uploader.couche, filename: uploader.filename})
      });
      if(response.status==401){
        navigate('/signin')
      }
      if (response.ok) {
        const data = await response.json();
        setPopulation(data.population)
        setResultAll(data.result_all)
        setUserLogins(data.users_have_logins)
        setLoginUsers(data.logins_have_users)
        setIdemName(data.noms_identiques)
        setLanched(false)
        if (data.error)  {setMsgError(data.error);setShowError(true)}
      } else {
        console.log('Failed.....')
        setLanched(false)
      }
        
    }

  };
  const controleSave = async () => {
    const response = await fetch('/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({  idauth: user.auth_id, idcouche: uploader.couche, type: 'dupliqué', filename: uploader.filename, nb_population: Object.entries(resultAll).length, population_found: resultAll, datedebut: uploader.datedebut, datefin: uploader.datefin })
    });

    if (response.ok) {
      const data = await response.json();
      console.log(data)
      if (data.message == 'succes') {

        setSaveAlertSuccess(true)
      }

    } else {
      setSaveAlertError(true)
      console.log('Failed.....')
    }

  };
  const goBack = () => { window.history.back() }

  
  return (
    <DashboardLayout>
      <div className='flex flex-rol text-orange-500 items-center font-semibold  text-2xl justify-center'>
        {uploader ? <h2 className='mr-5'>{getCouche(uploader.couche)}</h2> : <h2 className='mr-5'>-</h2>}
        {uploader ? <h2 className='mr-5'>{uploader.filename}</h2> : <h2 className='mr-5'>Absence d'extraction</h2>}
        {uploader ? <h2 className='ml-5'>{uploader.size}</h2> : <h2 className='mr-5'>-</h2>}
      </div>
     
      <div className='flex flex-col items-center justify-center'>
        <button onClick={controle} className=" flex items-center justify-center bg-orange-500 h-10 w-30 text-2xl font-semibold mt-3 text-white p-2 m-2 rounded-md">
        <FontAwesomeIcon icon={faCirclePlay} style={{color: "#fff", margin:"2px"}} />
          Lancer
        </button>
        {!uploader && <ThemeProvider theme={theme}>
          <Snackbar open={showAlert} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} autoHideDuration={4000} onClose={() => { setShowAlert(false) }}><Alert severity="info" color="primary"  variant='filled' sx={{color:'white'}} onClose={() => { setShowAlert(false) }}>
            <AlertTitle>Absence d'extraction</AlertTitle>
            <strong>Veuillez charger un fichier!</strong>
          </Alert>
          </Snackbar>
        </ThemeProvider>}
        
        <div className="flex flex-row items-center mt-4 mb-4 w-full">
          <hr className="flex-grow border-t border-orange-500 mr-4" />
          <h1 className="text-orange-500 text-2xl font-bold">RESULTATS</h1>
          <hr className="flex-grow border-t border-orange-500 ml-4" />
        </div>
        {lanched ? <div className="flex items-center justify-center h-full">
          <CircularProgress style={{ color: '#FF7900' }} />
        </div> : <TableGridDupliques population={population} loginUsers={loginUsers} userLogins={userLogins} idemName={idemName}/>}
      </div>
      <div className='flex flex-row itemms-center justify-center'>
        <button onClick={goBack} className=" flex items-center justify-center bg-orange-500 h-10 w-30 text-2xl font-semibold mt-3 text-white p-2 m-2 rounded-md">
        <FontAwesomeIcon icon={faCircleLeft} style={{color: "#fff", margin:"2px"}} />
          Retour
        </button>
        {resultAll ? <button onClick={controleSave} className=" flex items-center justify-center bg-orange-500 h-10 w-30 text-2xl font-semibold mt-3 text-white p-2 m-2 rounded-md">
        <FontAwesomeIcon icon={faFloppyDisk} style={{color: "#fff", margin:"2px"}} />
          Sauvegarder
        </button> : null}
        <ThemeProvider theme={theme}>
          <Snackbar open={saveAlertSuccess} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} autoHideDuration={4000} onClose={() => { setSaveAlertSuccess(false) }}>
            <Alert severity="success" color="primary"  variant='filled' sx={{color:'white'}} onClose={() => { setSaveAlertSuccess(false) }}>
              <strong>Sauvegardé avec succès</strong>
          </Alert>
          </Snackbar>
      </ThemeProvider>
      <Snackbar open={saveAlertError} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} autoHideDuration={4000} onClose={() => { setSaveAlertError(false) }}>
            <Alert severity="error" color="error"  variant='filled' sx={{color:'white'}} onClose={() => { setSaveAlertError(false) }}>
              <strong>Echec de sauvegarde!</strong>
            </Alert>
      </Snackbar>
      <Snackbar open={showError} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} autoHideDuration={5000} onClose={() => { setShowError(false) }}>
            <Alert severity="error" color="error"  variant='filled' sx={{color:'white'}} onClose={() => { setShowError(false) }}>
              <strong>{msgError}</strong>
            </Alert>
      </Snackbar>
      </div>

    </DashboardLayout>
  )
}

export default Dupliques;