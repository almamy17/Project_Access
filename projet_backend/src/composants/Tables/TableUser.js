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



export default  function TableGridUser(props) {
    const[rows,setRows]=useState(props.data)
    const [lanched,setLanched]=useState(false);
    const navigate = useNavigate();
    const [succes,setSucces]=useState(false)
    const [echec,setEchec]=useState(false)
    const [open,setOpen]=useState(false)
    const [open2,setOpen2]=useState(false)
    const [open3,setOpen3]=useState(false)
    const [open4,setOpen4]=useState(false)
    const [echecConnection,setEchecConnection]=useState(false)
    const [dataUser,setDataUser]=useState(null)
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
    const [nom, setNom] = useState('');

    const handleClickOpen = (id,nom,prenom) => {
      setId(id)
      setNom(nom.concat(' ',prenom))
      console.log(id)
      setOpen4(true);

    };
  
    const handleClose = () => {
      setOpen4(false);
    };
  function CustomToolbar() {
    return (
      <GridToolbarContainer className='flex flex-col items-start justify-start'>
        <div>
        <Box sx={{
                cursor:'pointer',
                width: 125,
                display: 'flex',
                margin:0.5,
                height: 45,
                fontSize:'12px',
                justifyContent:'center',
                alignItems:'center',
                borderRadius:30,
                bgcolor: '#4BB4E6',
                '&:hover': {
                  backgroundColor: '#4BB4E6',
                  opacity: [0.9, 0.8, 0.7],
                },
              }}>
                <FontAwesomeIcon icon={faUserPlus} style={{color: "#000000", margin:"2px"}} />
                 <div className='flex items-center justify-center' onClick={()=>addUser()}><h1 className='font-semibold'>Nouveau utilisateur</h1></div>
                
            </Box>
        </div>
        <GridToolbar />
      </GridToolbarContainer>
    );
  }
  const addUser = ()=>{
    setOpen2(true)
  }
 const SaveUser=async(e)=>{ 
    e.preventDefault()
    setOpen2(false)
    setOpen3(true)
    console.log(user.auth_id)  
    const response = await fetch("/signup", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body:JSON.stringify({idadmin:user.auth_id,nom:dataUser.nom,prenom:dataUser.prenom,telephone:dataUser.telephone,email:dataUser.email,departement:dataUser.departement,role:dataUser.role})
      });

      if (response.ok) {
        const data = await response.json();
        if(data.message==='succes') {setSucces(true); setOpen3(false);actualiser()}
        else if(data.message.includes('bad connection')){setEchecConnection(true);setOpen3(false)}
        else {setEchec(true);setOpen3(false)}
        
      } else {
        console.log('Failed.....')
        setOpen3(false)
        setLanched(false)
      }
 }
   
  const updateUser=async(id)=>{
    const response = await fetch(`/user/${id}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        
      });

      if (response.ok) {
        const data = await response.json();
        setOpen(true)
        setDataUser(data[0])
        // console.log(dataUser)
        // setnameInput(dataUser.nom)
      } else {
        console.log('Failed.....')
        setLanched(false)
      }
  }
  const deleteUser=async(id)=>{
    setOpen3(true)
    const response = await fetch(`/user/supprimer/${id}`, {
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
    const id=dataUser.id
    try {
        const response = await fetch(`/user/modifier/${id}`, {
          method: ['POST'],
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id:dataUser.id,nom:dataUser.nom,prenom:dataUser.prenom,telephone:dataUser.telephone,email:dataUser.email,departement:dataUser.departement,role:dataUser.role})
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
      const response = await fetch('/user/liste', {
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
    }, []); 
 
//   const rows=props.data
  const columns = [
    { field: 'id', headerName: 'ID', width: 30,sortable: false,
    filterable: false,
    align:'center',  headerAlign: 'center',
    editable:false },
    {
      field: 'login',
      headerName: 'LOGIN',
      align:'center',  headerAlign: 'center',
      width: 140,
      editable:false
    },
    {
      field: 'nom',
      headerName: 'NOM',
      align:'center',  headerAlign: 'center',
      width: 140,
      editable:false
    },
    {
      field: 'prenom',
      headerName: 'PRENOM',
      align:'center',  headerAlign: 'center',
      width: 140,
      editable:false
    },
    {
        field: 'telephone',
        headerName: 'TELEPHONE',
        width: 140,
        align:'center',  headerAlign: 'center',
        editable:false
      },

    {
      field: 'email',
      headerName: 'EMAIL',
      width: 200,
      align:'center',  headerAlign: 'center',
      editable:false
    },
    {
      field: 'departement',
      headerName: 'DEPARTEMENT',
      width: 100,
      align:'center',  headerAlign: 'center',
      editable:false
    },
    {
      field: 'role',
      headerName: 'RÔLE',
      align:'center',  headerAlign: 'center',
      width: 100,
    },
    {
        field: 'action',
        headerName: 'ACTIONS',
        align:'center',  headerAlign: 'center',
        width: 160,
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
              }}> <div className='flex items-center justify-center cursor-pointer' ><FontAwesomeIcon icon={faPen} style={{color: "#000000", margin:"2px"}} /><h1  className='font-semibold' onClick={()=>updateUser(params.row.id)}>Modifier</h1></div>
                
            </Box>       
            <Box sx={{
                cursor:'pointer',
                width: 75,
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
              }}> <FontAwesomeIcon icon={faTrash} style={{color: "#000000", margin:"2px"}} />
              <h1 className='flex items-center justify-center  font-semibold' onClick={()=>handleClickOpen(params.row.id, params.row.nom, params.row.prenom)}>Supprimer</h1>
                
            </Box></div>)
            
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
    margin:10,
    boxShadow: 3,
    border: 2,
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

{dataUser && Object.entries(dataUser).length>0 && <Modal open={open} onClose={() => setOpen(false)}>
        <ModalDialog         
            className="frameG"
            variant="solid"
            color='neutral'
        >          
          {/* <div > */}
            <div className='gesuser'>
                <h1 sx={{display:'flex', justifyContent:'center', alignItems:'center'}}>Modification - Utilisateur</h1>
               {/* <h3 className="message">{message}</h3> */}
                <form  className="form flex flex-wrap w-full"  onSubmit={update} style={{BoxSizing:'content-box'}} >
                    <div className='w-1/2'>
                    <input   className="m-2" type="text" value={dataUser.nom} placeholder="Nom" onChange={e=>setDataUser(prevState=>{return {...prevState,nom:e.target.value}})} required/> 
                    </div>
                    <div className='w-1/2'>
                    <input className="m-2" type="text" value={dataUser.prenom} placeholder="Prénom" onChange={e=>setDataUser(prevState=>{return {...prevState,prenom:e.target.value}})} required/> 
                    </div>
                   <div className='w-1/2'>
                   <input  className="m-2" type="email" value={dataUser.email} placeholder="Email" onChange={e=>setDataUser(prevState=>{return {...prevState,email:e.target.value}})} required/> 
                   </div>
                   <div className='w-1/2'>
                    <input className="m-2"  type="text" value={dataUser.telephone} placeholder="Téléphone" onChange={e=>setDataUser(prevState=>{return {...prevState,telephone:e.target.value}})} required/> 
                   </div>
                    <div className='w-1/2'>
                    <input className="m-2" type="text" value={dataUser.departement} placeholder="Département" onChange={e=>setDataUser(prevState=>{return {...prevState,departement:e.target.value}})} required/> 
                    </div>
                    <div className='w-1/2'>
                    <select className="m-2" value={dataUser.role} placeholder='Rôle' onChange={e=>setDataUser(prevState=>{return {...prevState,role:e.target.value}})}required>
                      <option value='controleur' selected={dataUser.role=='controleur'}>Contrôleur interne</option>
                      <option value='responsable' selected={dataUser.role=='responsable'}>Responsable contrôleur</option>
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
                <h1 sx={{display:'flex', justifyContent:'center', alignItems:'center'}}>Nouveau - Utilisateur</h1>
               {/* <h3 className="message">{message}</h3> */}
                <form  className="form flex flex-wrap w-full"  onSubmit={SaveUser} style={{BoxSizing:'content-box'}} >
                    <div className='w-1/2'>
                    <input   className="m-2" type="text"  placeholder="Nom" onChange={e=>setDataUser(prevState=>{return {...prevState,nom:e.target.value}})} required/> 
                    </div>
                    <div className='w-1/2'>
                    <input className="m-2" type="text"  placeholder="Prénom" onChange={e=>setDataUser(prevState=>{return {...prevState,prenom:e.target.value}})} required/> 
                    </div>
                   <div className='w-1/2'>
                   <input  className="m-2" type="email" placeholder="Email" onChange={e=>setDataUser(prevState=>{return {...prevState,email:e.target.value}})} required/> 
                   </div>
                   <div className='w-1/2'>
                    <input className="m-2"  type="text"  placeholder="Téléphone" onChange={e=>setDataUser(prevState=>{return {...prevState,telephone:e.target.value}})} required/> 
                   </div>
                    <div className='w-1/2'>
                    <select className="m-2"  onChange={e=>setDataUser(prevState=>{return {...prevState,departement:e.target.value}})}required>
                    <option value="-" selected>Département</option>
                      <option value='DACRQ/CIGR' >DACRQ/CIGR</option>
                      <option value='CSPT/DAC'>CSPT/DAC</option>
                    </select><br/>
                    </div>
                    <div className='w-1/2'>
                    <select className="m-2"  onChange={e=>setDataUser(prevState=>{return {...prevState,role:e.target.value}})}required>
                    <option value="-" selected>Rôle</option>
                      <option value='controleur' >Contrôleur interne</option>
                      <option value='responsable'>Responsable contrôleur</option>
                    </select><br/>
                    </div>
                    <div className='flex flex-row justify-center items-center'>
                    <input  type='reset' style={{backgroundColor:'red', height:45}}  value="Annuler"/>
                    <input  style={{backgroundColor:'#FF7900', height:45,}} type="submit" value="Ajouter"/>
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
<Snackbar open={succes} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} autoHideDuration={4000} onClose={() => { setSucces(false) }}><Alert severity="success" color="primary"  variant='filled' sx={{color:'white'}} onClose={() => { setSucces(false) }}>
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
<ThemeProvider theme={theme}>
<Snackbar open={echecConnection} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} autoHideDuration={5000} onClose={() => { setEchecConnection(false) }}><Alert severity="error"  color="error"  variant='filled' sx={{color:'white'}} onClose={() => { setEchecConnection(false) }}>
  <strong>Problème de connexion pour l'envoi de mail</strong>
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
        {/* <img src="/system-solid-39-trash.svg" alt="trash GIF" style={{width:75,height:75}}/> */}
        <lord-icon
        loading="lazy"
        trigger="loop"
        src="/system-outline-39-trash.json"
        style={{  width: '75px', height: '75px',}}
      ></lord-icon>
          {`Êtes-vous sûr de supprimer l'utilisateur ${nom}?`}
        </DialogTitle>
        <DialogActions sx={{display:'flex',flexDirection:"row",justifyContent:'center',alignItems:'center'}}>
        <Button onClick={()=>deleteUser(id)} 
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



