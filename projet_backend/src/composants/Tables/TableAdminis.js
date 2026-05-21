import * as React from 'react';
import { DataGrid, GridToolbar, GridToolbarContainer, frFR } from '@mui/x-data-grid';
import CustomNoRowsOverlay from '../NoRows';
import { ThemeProvider } from '@emotion/react';
import { horizontal, theme, vertical } from '../constantes';
import { grey } from '@mui/material/colors';
import { Alert, Backdrop, Box, CircularProgress, Snackbar } from '@mui/material';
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
import { faRotate } from '@fortawesome/free-solid-svg-icons';



export default  function TableGridAdmins(props) {
    const[rows,setRows]=useState(props.data)
    const [lanched,setLanched]=useState(false);
    const navigate = useNavigate();
    const [succes,setSucces]=useState(false)
    const [echec,setEchec]=useState(false)
    const [open,setOpen]=useState(false)
    const [open2,setOpen2]=useState(false)
    const [open3,setOpen3]=useState(false)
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

  function CustomToolbar() {
    return (
      <GridToolbarContainer className='flex flex-col items-start justify-start'>
        <div>
        <Box sx={{
                width: 120,
                display: 'flex',
                margin:0.5,
                height: 40,
                fontSize:'12px',
                justifyContent:'center',
                alignItems:'center',
                borderRadius:30,
                bgcolor: '#4BB4E6',
                '&:hover': {
                  backgroundColor: '#4BB4E6',
                  opacity: [0.9, 0.8, 0.7],
                },
              }}> <div className='flex items-center justify-center' onClick={()=>addUser()}><h1>Nouveau administrateur</h1></div>
                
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
    const response = await fetch("/admins/ajouter", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body:JSON.stringify({idadmin:user.auth_id,nom:dataUser.nom,prenom:dataUser.prenom,telephone:dataUser.telephone,email:dataUser.email})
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
    const response = await fetch(`/admins/${id}`, {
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
    const response = await fetch(`/admins/supprimer/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });

      if (response.ok) {
        const data = await response.json();
        if (data.message==='succes'){setSucces(true); setOpen3(false);actualiser()}
      } else {
        console.log('Failed.....')
        setOpen3(false)
        setLanched(false)
      }
    
  }
  const update=async(e)=>{
    e.preventDefault()
    setOpen(false)
    setOpen3(true)  
    const id=dataUser.id
    try {
        const response = await fetch(`/admins/modifier/${id}`, {
          method: ['POST'],
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id:dataUser.id,nom:dataUser.nom,prenom:dataUser.prenom,telephone:dataUser.telephone,email:dataUser.email})
        });
        const data = await response.json();
        setMessage(data.message);
        if(data.message==='succes') {
            setSucces(true)
            setOpen3(false)
            setOpen(false)
            actualiser()      
        } else {console.log("---ici---");setEchec(true);setOpen3(false)} // Mettre à jour l'état après avoir reçu les données
      } catch (error) {
        setEchec(true)
        setOpen3(false)
        setOpen(false)
        console.error('Error fetching data:', error);
      }
 }
  

  const actualiser = async () => {
    setLanched(true)  
      const response = await fetch('/admins/liste', {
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
        field: 'action',
        headerName: 'ACTIONS',
        align:'center',  headerAlign: 'center',
        width: 160,
        renderCell:params=>{
            return (
            <div className='flex flex-row'><Box sx={{
                width: 65,
                height: 30,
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
              }}> <div className='flex items-center justify-center' ><h1 onClick={()=>updateUser(params.row.id)}>Modifier</h1></div>
                
            </Box>       
            <Box sx={{
                width: 65,
                display: 'flex',
                margin:0.5,
                height: 30,
                fontSize:'12px',
                justifyContent:'center',
                alignItems:'center',
                borderRadius:30,
                bgcolor: '#4BB4E6',
                '&:hover': {
                  backgroundColor: '#4BB4E6',
                  opacity: [0.9, 0.8, 0.7],
                },
              }}> <h1 className='flex items-center justify-center' onClick={()=>deleteUser(params.row.id)}>Supprimer</h1>
                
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
                <h1 sx={{display:'flex', justifyContent:'center', alignItems:'center'}}>Modification - Administrateur</h1>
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
                <h1 sx={{display:'flex', justifyContent:'center', alignItems:'center'}}>Nouveau - administrateurs</h1>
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
</>

 )

}



