import * as React from 'react';
import { DataGrid, GridToolbar, GridToolbarContainer, frFR } from '@mui/x-data-grid';
import CustomNoRowsOverlay from '../NoRows';
import { ThemeProvider } from '@emotion/react';
import { horizontal, theme, vertical } from '../constantes';
import { grey } from '@mui/material/colors';
import { Alert, Backdrop, Box, Button, CircularProgress, Dialog, DialogActions, DialogTitle, Snackbar } from '@mui/material';
import { format } from 'date-fns';
import {useNavigate } from 'react-router-dom';
import UserDialog from '../../forms/formUser';
import Modal from '@mui/joy/Modal';
import ModalDialog from '@mui/joy/ModalDialog';

import Typography from '@mui/joy/Typography';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPen, faRotate, faTrash, faUserPlus } from '@fortawesome/free-solid-svg-icons';



export default  function TableGridSmdp(props) {
    const[rows,setRows]=useState(props.data)
    const [lanched,setLanched]=useState(false);
    const navigate = useNavigate();
    const [succes,setSucces]=useState(false)
    const [echec,setEchec]=useState(false)
    const [open,setOpen]=useState(false)
    const [open2,setOpen2]=useState(false)
    const [open3,setOpen3]=useState(false)
    const [open4,setOpen4]=useState(false)
    const [dataMdp,setDataMdp]=useState(null)
    const user = useSelector((state) => state.userState.user)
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
    
    // const [data,setData]=useState({})
    const [message, setMessage] = useState('');
    const [id, setId] = useState('');
    const handleClose = () => {
      setOpen4(false);
    };
    const handleClickOpen = (id,nom,prenom) => {
      setId(id)
      setOpen4(true);

    };

  function CustomToolbar() {
    return (
      <GridToolbarContainer className='flex flex-col items-start justify-start'>
        <div>
        <Box sx={{
                cursor:'pointer',
                width: 145,
                display: 'flex',
                margin:0.5,
                height: 45,
                fontSize:'15px',
                justifyContent:'center',
                alignItems:'center',
                borderRadius:30,
                bgcolor: '#4BB4E6',
                '&:hover': {
                  backgroundColor: '#4BB4E6',
                  opacity: [0.9, 0.8, 0.7],
                },
              }}> <div className='flex items-center justify-center font-semibold' onClick={()=>addMdp()}><FontAwesomeIcon icon={faUserPlus} style={{color: "#000000", margin:"2px"}} /><h1>Nouvelle stratégie</h1></div>
                
            </Box>
        </div>
        <GridToolbar />
      </GridToolbarContainer>
    );
  }
  const addMdp = ()=>{
    setOpen2(true)
  }
 const SaveMdp=async(e)=>{ 
    e.preventDefault()
    setOpen2(false)
    setOpen3(true)  
    const response = await fetch("/strag_mdp/ajouter", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body:JSON.stringify({idadmin:user.auth_id,libele:dataMdp.libele,length:dataMdp.length,complexite:dataMdp.complexite,lifetime:dataMdp.lifetime,histo_mdp:dataMdp.histo_mdp,nb_tentative:dataMdp.nb_tentative,expirable:dataMdp.expirable})
      });

      if (response.ok) {
        const data = await response.json();
        if(data.message==='succes') {setSucces(true); setOpen3(false);actualiser()}
        else {setEchec(true);setOpen3(false)}
        
      } else {
        console.log('Failed.....')
        setOpen3(false)
        setLanched(false)
      }
 }
   
  const updateMdp=async(id)=>{
    const response = await fetch(`/strag_mdp/${id}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        
      });

      if (response.ok) {
        const data = await response.json();
        setOpen(true)
        setDataMdp(data[0])
        // console.log(dataMdp)
        // setnameInput(dataMdp.libele)
      } else {
        console.log('Failed.....')
        setLanched(false)
      }
  }
  const deleteMdp=async(id)=>{
    setOpen3(true)
    const response = await fetch(`/strag_mdp/supprimer/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });

      if (response.ok) {
        const data = await response.json();
        if (data.message==='succes'){setSucces(true); setOpen3(false);setOpen4(false);actualiser()}
      } else {
        console.log('Failed.....')
        setOpen3(false)
        setOpen4(false)
        setLanched(false)
      }
    
  }
  const update=async(e)=>{
    e.preventDefault()
    setOpen(false)
    setOpen3(true)
    const id=dataMdp.id
    try {
        const response = await fetch(`/strag_mdp/modifier/${id}`, {
          method: ['POST'],
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id:id,idadmin:user.auth_id,libele:dataMdp.libele,length:dataMdp.length,complexite:dataMdp.complexite,lifetime:dataMdp.lifetime,histo_mdp:dataMdp.histo_mdp,nb_tentative:dataMdp.nb_tentative,expirable:dataMdp.expirable})
        });
        const data = await response.json();
        setMessage(data.message);
        if(data.message==='succes') {
            setSucces(true)
            actualiser()
            setOpen3(false)
        }else {setEchec(true);setOpen3(false)} // Mettre à jour l'état après avoir reçu les données
      } catch (error) {
        setEchec(true)
        setOpen3(false)
        console.error('Error fetching data:', error);
      }
 }
  

  const actualiser = async () => {
    setLanched(true)  
      const response = await fetch('/strag_mdp/liste', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });

      if (response.ok) {
        const data = await response.json();
        setRows(Object.values(data))
        setLanched(false)
      } else {
        console.log('Failed.....')
        setLanched(false)
      }
    }
  
    useEffect(() => {
      // Fonction asynchrone 
      actualiser(); // Appeler la fonction asynchrone dans useEffect
    }, []); // 
 
//   const rows=props.data
  const columns = [
    { field: 'id', headerName: 'ID', align:'center',  headerAlign: 'center', width: 40,sortable: false,
    filterable: false,
    editable:false },
    {
      field: 'libele',
      headerName: 'LIBELE',
      width: 100,
      align:'center',  headerAlign: 'center',
      editable:false
    },
    {
      field: 'length',
      headerName: 'LENGTH',
      width: 90,
      align:'center',  headerAlign: 'center',
      editable:false
    },
    {
        field: 'complexite',
        headerName: 'COMPLEXITE',
        width: 150,
        align:'center',  headerAlign: 'center',
        editable:false
      },

    {
      field: 'lifetime',
      headerName: 'LIFETIME',
      align:'center',  headerAlign: 'center',
      width: 100,
      editable:false
    },
    {
      field: 'histo_mdp',
      headerName: 'HISTO MDP',
      align:'center',  headerAlign: 'center',
      width: 110,
      editable:false
    },
    {
      field: 'nb_tentative',
      headerName: 'NB TENTATIVE',
      align:'center',  headerAlign: 'center',
      width: 140,
    },
    {
        field: 'expirable',
        headerName: 'EXPIRABLE',
        align:'center',  headerAlign: 'center',
        width: 120,
      },
    {
        field: 'action',
        headerName: 'ACTIONS',
        align:'center',  headerAlign: 'center',
        width: 150,
        renderCell:params=>{
            return (
            <div className='flex flex-row'><Box sx={{
                cursor:'pointer',
                width: 70,
                height: 35,
                margin:0.5,
                display:'flex',
                justifyContent:'center',
                alignItems:'center',
                fontSize:'12px',
                borderRadius:30,
                bgcolor: '#50BE87',
                '&:hover': {
                  backgroundColor: '#50BE87',
                  opacity: [0.9, 0.8, 0.7],
                },
              }}> <div className='flex items-center justify-center cursor-pointer' ><FontAwesomeIcon icon={faPen} style={{color: "#000000", margin:"2px"}} /><h1 className='font-semibold' onClick={()=>updateMdp(params.row.id)}>Modifier</h1></div>
                
            </Box>       
            <Box sx={{
                cursor:'pointer',
                width: 70,
                display: 'flex',
                margin:0.5,
                height: 35,
                fontSize:'12px',
                justifyContent:'center',
                alignItems:'center',
                borderRadius:30,
                bgcolor: '#4BB4E6',
                '&:hover': {
                  backgroundColor: '#4BB4E6',
                  opacity: [0.9, 0.8, 0.7],
                },
              }}><FontAwesomeIcon icon={faTrash} style={{color: "#000000", margin:"2px"}} /> <h1 className='flex items-center justify-center cursor-pointer font-semibold'  onClick={()=>handleClickOpen(params.row.id)}>Supprimer</h1>
                
            </Box>
            </div>)
            
        }
       
    },
  ];
  
 return(
    <>
  <ThemeProvider theme={theme}>
    <div className='flex items-center justify-center m-10 p-2'>
        <button onClick={actualiser} className=" flex items-center justify-center bg-orange-500 h-10 w-30 text-2xl font-semibold mt-5 text-white py-2 px-4 rounded-md">
        <FontAwesomeIcon icon={faRotate} style={{color: "#fff", margin:"2px"}} />
            actualiser
        </button>
    </div>
  <DataGrid
  columns={columns}
  rows={rows}
  getRowId={row=>row.id}
  slots={{ toolbar: CustomToolbar ,noRowsOverlay: CustomNoRowsOverlay}}
  disableColumnMenu={true}
//   onRowDoubleClick={handleRowDoubleClick}
  disableVirtualization={true}
  autoHeight
  sx={{    
    padding:3,
    boxShadow: 3,
    border: 2,
    margin:10,
    // minHeight:100,
    borderColor: 'primary',
    '& .MuiDataGrid-cell:hover': {
      color: 'primary',
    },
    '& .MuiDataGrid-columnHeaderTitle': {
      color: grey[600],
      fontSize:15,
      fontFamily:'Helvetica Neue',
      fontWeight:600
    },
    '& 	.MuiDataGrid-toolbarContainer': {
      // color: 'black',
      fontSize:24,
      
    },
    '& .MuiButtonBase-root':{
      color:'primary',
      fontSize:'20px'
      
    },
    '& .MuiSvgIcon-root':{
      fontSize:'25px'
      
    },
    '& .MuiDataGrid-virtualScrollerContent':{
      minHeight:'50px'
      
    }
  }}
  localeText={frFR.components.MuiDataGrid.defaultProps.localeText}
  
/>

</ThemeProvider>

{dataMdp && Object.entries(dataMdp).length>0 && <Modal open={open} onClose={() => setOpen(false)}>
        <ModalDialog         
            className="frameG"
            variant="solid"
            color='neutral'
        >          
          {/* <div > */}
            <div className='gesuser'>
                <h1 sx={{display:'flex', justifyContent:'center', alignItems:'center'}}>Informations - Stratégie de mot de passe</h1>
               {/* <h3 className="message">{message}</h3> */}
                <form  className="form flex flex-wrap w-full"  onSubmit={update} style={{BoxSizing:'content-box'}} >
                    <div className='w-1/2'>
                    <input   className="m-2" type="text" value={dataMdp.libele} placeholder="Libele" onChange={e=>setDataMdp(prevState=>{return {...prevState,libele:e.target.value}})} required/> 
                    </div>
                    <div className='w-1/2'>
                    <input className="m-2" type="number" value={dataMdp.length} placeholder="Length" onChange={e=>setDataMdp(prevState=>{return {...prevState,length:e.target.value}})} required/> 
                    </div>
                    <div className='w-1/2'>
                    <label for="complexite">Complexité</label>
                    <select className="m-2" name='complexite' value={dataMdp.complexite} onChange={e=>setDataMdp(prevState=>{return {...prevState,complexite:e.target.value}})}required>
                      <option value='numerique'>numérique</option>
                      <option value='alphabetique'>alphabétique</option>
                      <option value='alphanumerique'>alphanumérique</option>
                    </select><br/>
                    </div>
                   <div className='w-1/2'>
                    <input className="m-2"  type="number" value={dataMdp.lifetime} placeholder="Lifetime" onChange={e=>setDataMdp(prevState=>{return {...prevState,lifetime:e.target.value}})} required/> 
                   </div>
                    <div className='w-1/2'>
                    <input className="m-2" type="number" value={dataMdp.histo_mdp} placeholder="Historique de MDP" onChange={e=>setDataMdp(prevState=>{return {...prevState,histo_mdp:e.target.value}})} required/> 
                    </div>
                    <div className='w-1/2'>
                    <input className="m-2" type="number" value={dataMdp.nb_tentative} placeholder="Nb tentative" onChange={e=>setDataMdp(prevState=>{return {...prevState,nb_tentative:e.target.value}})} required/> 
                    </div>
                    <div className='w-1/2'>
                    <label for="expirable">Expirable</label>
                    <select className="m-2" name='expirable' value={dataMdp.expirable} onChange={e=>setDataMdp(prevState=>{return {...prevState,expirable:e.target.value}})}required>
                      <option value='true'>Oui</option>
                      <option value='false'>Non</option>
                    </select><br/>
                    </div>
                    <div className='flex flex-row justify-center items-center'>
                    <input  type='reset' style={{backgroundColor:'red', height:45}}  value="Annuler"/>
                    <input  style={{backgroundColor:'#FF7900', height:45,}} type="submit" value="Sauvegarder"/>
                    </div>
                </form>
            </div>
        {/* </div> */}
        </ModalDialog>
      </Modal>}
      <Modal open={open2} onClose={() => setOpen2(false)}>
        <ModalDialog         
            className="frameG"
            variant="solid"
            color='neutral'
        >          
          {/* <div > */}
            <div className='gesuser'>
                <h1 sx={{display:'flex', justifyContent:'center', alignItems:'center'}}>Nouvelle Stratégie</h1>
               {/* <h3 className="message">{message}</h3> */}
               <form  className="form flex flex-wrap w-full"  onSubmit={SaveMdp} style={{BoxSizing:'content-box'}} >
                    <div className='w-1/2'>
                    <input   className="m-2" type="text"  placeholder="Libele" onChange={e=>setDataMdp(prevState=>{return {...prevState,libele:e.target.value}})} required/> 
                    </div>
                    <div className='w-1/2'>
                    <input className="m-2" type="number"  placeholder="Length" onChange={e=>setDataMdp(prevState=>{return {...prevState,length:e.target.value}})} required/> 
                    </div>
                    <div className='w-1/2'>
                    <label for="complexite">Complexité</label>
                    <select className="m-2" name='complexite'  onChange={e=>setDataMdp(prevState=>{return {...prevState,complexite:e.target.value}})}required>
                      <option value='numerique'>numérique</option>
                      <option value='alphabetique'>alphabétique</option>
                      <option value='alphanumerique'>alphanumérique</option>
                    </select><br/>
                    </div>
                   <div className='w-1/2'>
                    <input className="m-2"  type="number"  placeholder="Lifetime" onChange={e=>setDataMdp(prevState=>{return {...prevState,lifetime:e.target.value}})} required/> 
                   </div>
                    <div className='w-1/2'>
                    <input className="m-2" type="number"  placeholder="Historique de MDP" onChange={e=>setDataMdp(prevState=>{return {...prevState,histo_mdp:e.target.value}})} required/> 
                    </div>
                    <div className='w-1/2'>
                    <input className="m-2" type="number"  placeholder="Nb tentative" onChange={e=>setDataMdp(prevState=>{return {...prevState,nb_tentative:e.target.value}})} required/> 
                    </div>
                    
                    <div className='w-1/2'>
                    <label for="expirable">Expirable</label>
                    <select className="m-2" name='expirable'  onChange={e=>setDataMdp(prevState=>{return {...prevState,expirable:e.target.value}})}required>
                      <option value='true'>Oui</option>
                      <option value='false'>Non</option>
                    </select><br/>
                    </div>
                    <div className='flex flex-row justify-center items-center'>
                    <input  type='reset' style={{backgroundColor:'red', height:45}}  value="Annuler"/>
                    <input  style={{backgroundColor:'#FF7900', height:45,}} type="submit" value="Sauvegarder"/>
                    </div>
                </form>
            </div>
        {/* </div> */}
        </ModalDialog>
      </Modal>
      <Backdrop
        sx={{ color: '#FF7900', zIndex: (theme) => theme.zIndex.drawer + 3 }}
        open={open3}
        onClick={()=>setOpen3(false)}
      >
        {/* <CircularProgress color="inherit" /> */}
        <lord-icon
        loading="lazy"
        trigger="loop"
        src="/wired-outline-334-loader-5.json"
        style={{  width: '75px', height: '75px',}}
      ></lord-icon>
      </Backdrop>
      <ThemeProvider theme={theme}>
<Snackbar open={succes} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} autoHideDuration={4000} onClose={() => { setSucces(false) }}><Alert severity="info" color="primary"  variant='filled' sx={{color:'white'}} onClose={() => { setSucces(false) }}>
  <strong>Traitement effectué</strong>
</Alert>
</Snackbar>
</ThemeProvider>
<ThemeProvider theme={theme}>
<Snackbar open={echec} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} autoHideDuration={4000} onClose={() => { setEchec(false) }}><Alert severity="danger"  color="primary"  variant='filled' sx={{color:'white'}} onClose={() => { setEchec(false) }}>
  <strong>Echec lors du Traitement</strong>
</Alert>
</Snackbar>
</ThemeProvider>
<Dialog
        open={open4}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title" sx={{display:'flex',flexDirection:"column",justifyContent:'center',alignItems:'center'}}>
        <lord-icon
        loading="lazy"
        trigger="loop"
        src="/system-outline-39-trash.json"
        style={{  width: '75px', height: '75px',}}
      ></lord-icon>
        {/* <img src="/system-solid-39-trash.svg" alt="trash GIF" style={{width:75,height:75}}/> */}
          {`Êtes-vous sûr de supprimer cette stratégie?`}
        </DialogTitle>
        <DialogActions sx={{display:'flex',justifyContent:'center',alignItems:'center'}}>
        
        <Button onClick={()=>deleteMdp(id)} 
          sx={{
            fontFamily: "Helvetica Neue",
            color:'#FF7900',
            fontWeight:600,
            fontSize:20
          }}
          autoFocus>
            OUI
          </Button>
          <Button onClick={handleClose}
           sx={{
            fontFamily: "Helvetica Neue",
            color:'#FF7900',
            fontWeight:600,
            fontSize:20
          }}
          >NON</Button>
          
        </DialogActions>
      </Dialog>
</>

 )

}



