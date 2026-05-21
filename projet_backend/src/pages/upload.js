import React, { useEffect, useState } from 'react';

import { DashboardLayout } from '../composants/Layout';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBroom, faCircleCheck, faFolderOpen, faUpload } from '@fortawesome/free-solid-svg-icons';
import { useDispatch, useSelector } from 'react-redux';
import { resetUploaderFile, uploader_file } from '../redux/actions/uploader.action';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import TableComponent from './table';
import DatePicker from 'react-datepicker';

import CircularProgress from '@mui/material/CircularProgress';
import { Alert, AlertTitle, Box, Button, Snackbar, ThemeProvider } from '@mui/material';
import { horizontal, theme, vertical } from '../composants/constantes';
import { green } from '@mui/material/colors';

import { store, persistor } from '../redux/store';
import ExampleComponent from './table2';
import { resetMatcherFile } from '../redux/actions/matcher.action';
const Upload = () => {
  const data0 = {
    'colonne1': { 'clé1': 'valeur1', 'clé2': 'valeur2' },
    'colonne2': { 'clé3': 'valeur3', 'clé4': 'valeur4' },
    'colonne3': { 'clé5': 'valeur5', 'clé6': 'valeur6' },
  }
  const data_matching = useSelector((state) => state.matcherState.matcher)
  const [showAlert, setShowAlert] = useState(false)
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedCouche, setSelectedCouche] = useState('1');
  const dispatch = useDispatch()
  const data_file_uploaded = useSelector((state) => state.uploaderState.uploader)
  const [sheetList, setSheetList] = useState(data_matching? data_matching?.sheetListSave: []);

  const [correspondence, setCorrespondence] = useState({});
  const [selectedValues, setSelectedValues] = useState(data_matching? data_matching?.feuilles: {});
  const [colonnes_resp, setColonnesr] = useState(data_matching? data_matching?.colonnes: {});
  const [datas, setData] = useState(data0);
  const [colonnes_all, setColonnesAll] = useState(data_matching? data_matching?.colonnes_all: {});
  const [lanched, setLanched] = useState(false)
  const [lanched2, setLanched2] = useState(false)
  const [lanched3, setLanched3] = useState(true)

  const [succes, setSucces] = useState(false)
  const [reseted, setReseted] = useState(false)
  const [nextStep, setNextStep] = useState(false)
  const [fileLoaded, setFileLoaded] = useState(false)
  const [selectedDateDebut, setSelectedDateDebut] = useState(null);
  const [selectedDateFin, setSelectedDateFin] = useState(null);
  const navigate=useNavigate()
  //   const initializeSelectedValuesTa = (data) => {
  //     const initialSelectedValuesTa = {};
  //     Object.keys(data).forEach(column => {
  //       initialSelectedValuesTa[column] = {};
  //       Object.keys(data[column]).forEach(key => {
  //         initialSelectedValuesTa[column][key] = '';
  //       });
  //     })
  //     setSelectedValuesTa(initialSelectedValuesTa);
  // };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleFileSubmit = async (e) => {
    e.preventDefault();
    setLanched3(false)
    setFileLoaded(true)
    setNextStep(false)
    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('couche', selectedCouche)
    if (selectedFile) {
      try {
        setLanched(true)
        const response = await fetch('/upload', {
          method: 'POST',
          headers: {  'Authorization': 'Bearer ' + localStorage.getItem('access_token')  },
          body: formData
        });
        if(response.status==401){
          navigate('/signin')
        }
        if (!response.ok) {
          setLanched(false)
          throw new Error('Erreur lors du chargement du fichier Excel');
        }
        
        const data = await response.json();
        setColonnesAll(data['4'])
        // await new Promise((resolve) => setTimeout(resolve, 2000));
        setLanched(false)
        setCorrespondence(data['1'])
        setColonnesr(data['3'])
        setSheetList(data['2'])
        setSelectedValues(data['1']);
        
        console.log(colonnes_resp)
        if (selectedFile && selectedCouche) {
          const data_file = {
            filename: selectedFile.name,
            size: formatBytes(selectedFile.size),
            couche: selectedCouche,
            datedebut:selectedDateDebut,
            datefin:selectedDateFin
          }
          dispatch(uploader_file(data_file))

        }
      } catch (error) {
        console.error(error);
      }
    } else {
      if (data_file_uploaded == null) setShowAlert(true)
    }

  }

  const handleSelectCoucheChange = (e) => {
    setSelectedCouche(e.target.value);
  };
  const changeCorrespondence = async (sheetName, value) => {
    try {
      // setLanched(true)
      const response = await fetch('/changecorres', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ selectedCouche, filename: selectedFile.name, sheetName, value, values: Object.values(selectedValues) })
      });
      if (response.ok) {
        const cols = await response.json();
        console.log(cols)
        setColonnesr((prevState) => ({ ...prevState, [sheetName]: cols }))
        // console.log(colonnes_resp)
      }
    }
    catch (error) {
      console.error(error);
    }
  }
  const handleSelectChange = (event, sheetName) => {
    const value = event.target.value;
    setSelectedValues((prevState) => ({ ...prevState, [sheetName]: value }));
    // setColonnesAll((prevState)=>({...prevState, [value]: prevState[value] }))
    // changeCorrespondence(sheetName, value)
    console.log(colonnes_all)

  };

  const handleSubmit1 = async (event) => {
    event.preventDefault();
    setNextStep(false)
    setFileLoaded(false)
    setLanched2(true)
    setLanched3(false)  
    // setCorrespondence(selectedValues);
    try{
      if(selectedFile || data_file_uploaded){
        const response = await fetch('/uploadd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + localStorage.getItem('access_token') },
        body: JSON.stringify({couche:selectedFile? selectedCouche:data_file_uploaded.couche,filename:selectedFile? selectedFile.name:data_file_uploaded.filename,correspondance:selectedValues})
        })
        if(response.status==401){
          navigate('/signin')
        }
        if (response.ok) {
          setNextStep(true) 
          setLanched2(false)
          setColonnesr({})     
          const data = await response.json();
          
          // console.log(data)
          // setColonnesAll(data['4'])
          setColonnesr(data['3'])

        }
      };
      }
    catch (error) {
      setLanched(false)
      setLanched2(false)
      setLanched3(true)  
    console.error(error);
  }
    
  };
  useEffect(()=>{

  },[selectedValues,colonnes_all,colonnes_resp,correspondence])
  

  
  const handleFolderIconClick = () => {
    document.getElementById('file-upload').click();
  };
  const formatBytes = (bytes) => {
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    if (bytes === 0) return '0 Byte';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${parseFloat((bytes / Math.pow(1024, i)).toFixed(2))} ${sizes[i]}`;
  };

  const resetFileData = async () => {
    const response = await fetch('/resetfile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + localStorage.getItem('access_token') },
      })
      if(response.status==401){
        navigate('/signin')
      }
      if(response.ok){
         // Appel de la méthode purge sur le persistor
        dispatch(resetUploaderFile())
        dispatch(resetMatcherFile())
        setSelectedValues({})
        setSelectedFile(null)
        setReseted(true)
        setSucces(false)
      }
    }
  

  return (
    <DashboardLayout>
      <form onSubmit={handleFileSubmit} encType="multipart/form-data">
      <div className='flex flex-rol  items-center font-semibold  text-xl justify-center mt-3 mb-5'>
        <h2>Début:</h2>
        <DatePicker
          selected={selectedDateDebut}
          onChange={date => setSelectedDateDebut(date)}
          dateFormat="dd/MM/yyyy"
          placeholderText="Sélectionnez une date"
          className="border-2 text-sm border-orange-500 px-2 py-2 mr-2 ml-2 w-20 rounded-lg"
        />
        <h2>Fin:</h2>
        <DatePicker
          selected={selectedDateFin}
          onChange={date => setSelectedDateFin(date)}
          dateFormat="dd/MM/yyyy"
          placeholderText="Sélectionnez une date"

          className="border-2 text-sm border-orange-500 px-2 py-2 mr-2 ml-2 w-20 rounded-lg"
        />
      </div>
        <div className='flex  flex-row items-center justify-center mt-25 py-1'>
          <div className="flex  flex-col items-center text-xl font-semibold bg-transparent border-2 border-orange-500 text-orange-500 w-50 h-15 p-2 mr-10 rounded-md">
            <h2>Couche</h2>
            <select name="couche" value={selectedCouche} onChange={handleSelectCoucheChange} className="flex items-center bg-transparent justify-center text-2xl font-semibold w-full h-10 px-4 py-2 rounded-md text-orange-500 border-orange-500 focus:outline-none focus:orange-500 focus:orange-500" >
              <option value="1" >APP</option>
              <option value="2" >BD</option>
              <option value="3" >OS</option>
            </select>
          </div>
          <div className="flex  flex-col items-center text-xl font-semibold bg-transparent border-2 border-orange-500 text-orange-500 w-60 h-15 p-2 ml-10 rounded-md">
            <h2>Charger fichier</h2>
            {/* <FontAwesomeIcon icon={faFolderOpen} color='#FF7900' size='2xl' className='cursor-pointer' onClick={handleFolderIconClick} /> */}
            <lord-icon
        loading="lazy"
        stroke="100"
        trigger="morph"
        src="/wired-outline-120-folder-open-morph.json"
        style={{  width: '60px', height: '50px',}}
        onClick={handleFolderIconClick}
      ></lord-icon>
          </div>
        </div>
        <div className='flex flex-row justify-center items-center text-orange-500 text-xl'>
          <input
            id="file-upload"
            type="file"
            onChange={handleFileChange}
            className="hidden"
            accept=".xlsx, .xls"
          />

          {/* {selectedFile !=null ? <h2 className='mr-3 '>{selectedFile.name}</h2>: <h2 className='mr-3'>Aucune extraction chargée</h2> } */}
          {/* {selectedFile? <h2 className='mr-3 '>{selectedFile.name}</h2>: <h2 className='mr-3'>Aucune extraction chargée</h2> }
    {selectedFile? <h2 className='ml-3'>{formatBytes(selectedFile.size)}</h2>: null} */}
          {selectedFile && <div className='flex flex-row'><h2 className='mr-3 '>{selectedFile.name}</h2><h2 className='ml-3'>{formatBytes(selectedFile.size)}</h2></div>}
          {!selectedFile && data_file_uploaded?.filename && <div className='flex flex-row'><h2 className='mr-3 '>{data_file_uploaded?.filename}</h2><h2 className='ml-3'>{data_file_uploaded?.size}</h2></div>}
          {!selectedFile && !data_file_uploaded && <h2 className='mr-3 '>Aucune extraction chargée</h2>}
        </div>
        <div className='flex  items-center justify-center'>
          <div><button onClick={resetFileData} className=" flex items-center justify-center bg-black h-10 w-30 text-2xl font-semibold mt-3  mr-3 text-white p-2 rounded-md">
          <FontAwesomeIcon icon={faBroom} style={{color: "#fff", margin:"2px"}} />
            Reset
          </button></div><div>
          <button type='submit' className=" flex items-center justify-center bg-orange-500 h-10 w-30 text-2xl font-semibold mt-3 mt-3 text-white p-2 rounded-md">
          <FontAwesomeIcon icon={faUpload} style={{color: "#fff", margin:"2px"}} />
            Charger
          </button></div>
          <div>
          <ThemeProvider theme={theme}>
            <Snackbar open={showAlert} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} autoHideDuration={4000} onClose={() => { setShowAlert(false) }}><Alert severity="info" variant='filled' sx={{ color: 'white' }} color="primary" onClose={() => { setShowAlert(false) }}>
              <AlertTitle>Absence d'extraction</AlertTitle>
              <strong>Veuillez charger un fichier!</strong>
            </Alert>
            </Snackbar>
          </ThemeProvider>
          <ThemeProvider theme={theme}>
            <Snackbar open={reseted} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} autoHideDuration={4000} onClose={() => { setReseted(false) }}><Alert severity="success" variant='filled' sx={{ color: 'white' }} color="primary" onClose={() => { setReseted(false) }}>
              <strong>DataFile réinitialisé!</strong>
            </Alert>
            </Snackbar>
          </ThemeProvider>
          </div>
        </div>
      </form>

      {lanched ? <div className="flex items-center justify-center h-full">
        {/* <CircularProgress style={{ margin: '20px', color: '#FF7900' }} /> */}
         <lord-icon
        loading="lazy"
        trigger="loop"
        src="/wired-outline-334-loader-5.json"
        style={{  width: '75px', height: '75px',}}
      ></lord-icon>
      </div> : <form onSubmit={handleSubmit1}>
        {((sheetList && sheetList.length> 0 && Object.entries(selectedValues).length > 0) )&& <h2 className='flex items-center justify-center font-bold text-xl text-orange-500 mt-2'>Feuilles</h2>}
        <div className='flex items-center justify-center '>
          {Object.entries(selectedValues).length > 0 ? (
            <ul className="px-3  py-3 h-40 border-2 border-orange-500 overflow-auto">
              {Object.entries(selectedValues).map(([sheetName, selectedValue]) => (
                <li key={sheetName}>
                  <strong>{sheetName}</strong>:
                  <select value={selectedValue} onChange={(event) => handleSelectChange(event, sheetName)}>
                    { sheetList && sheetList.map((sheet) => (<option value={sheet} selected={selectedValue === sheet}>{sheet}</option>))}
                  </select>
                </li>
              ))}
            </ul>
            
          ) : null}
         
        </div>
        <div className='flex  items-center justify-center'>
            {(Object.entries(selectedValues).length > 0 ) && <button type='submit' className=" flex items-center justify-center bg-orange-500 h-10 w-30 text-2xl font-semibold mt-5 text-white py-2 px-4 rounded-md">
            <FontAwesomeIcon icon={faCircleCheck} style={{color: "#fff", margin:"2px"}} />
              Valider Feuilles
            </button>}
          </div>
        </form>}

        
        {lanched2 ? <div className="flex items-center justify-center h-full">
        {/* <CircularProgress style={{ margin: '20px', color: '#FF7900' }} /> */}
        <lord-icon
        loading="lazy"
        trigger="loop"
        src="/wired-outline-334-loader-5.json"
        style={{  width: '75px', height: '75px',}}
      ></lord-icon>
      </div> : <>
            {selectedValues && Object.entries(selectedValues).length>0 && colonnes_resp && Object.entries(colonnes_resp).length>0 && colonnes_all && Object.entries(colonnes_all).length>0 &&  nextStep && <ExampleComponent correspondance={selectedValues} data={colonnes_resp} colonnes={colonnes_all} sheetList={sheetList}/>}
            {/* {correspondence && colonnes_resp  && colonnes_all && nextStep && !fileLoaded && <TableComponent correspondence={correspondence} data={colonnes_resp} colonnes={colonnes_all} taFinal={handleTaFinal} /> } */}
          </>}
          <>
          { lanched3 && data_matching && selectedValues && Object.entries(selectedValues).length>0 && colonnes_resp && Object.entries(colonnes_resp).length>0 && colonnes_all && Object.entries(colonnes_all).length>0  && <ExampleComponent correspondance={selectedValues} data={colonnes_resp} colonnes={colonnes_all} sheetList={sheetList}/> }
          </>
      </DashboardLayout>
  )
}

export default Upload;