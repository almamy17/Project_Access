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



export default  function TableGridSechan(props) {
    const[rows,setRows]=useState(props.data)
    const [lanched,setLanched]=useState(false);
    const navigate = useNavigate();
    const [succes,setSucces]=useState(false)
    const [echec,setEchec]=useState(false)
    const [open,setOpen]=useState(false)
    const [open2,setOpen2]=useState(false)
    const [open3,setOpen3]=useState(false)
    const [dataEchan,setDataEchan]=useState({})
    const user = useSelector((state) => state.userState.user)
    const style_button={
        // marginTop:'15px',
        color:'black',
        background:'#FF7900',
        justifyContent:'center',
        alignItems:'center',
        border:'None',
        height:'40px',
        fontWeight:'600',
        fontFamily:'',
        fontSize:'20px',
        padding:'3px'
    }
    
    const [data,setData]=useState({})
    const [message, setMessage] = useState('');
    const [plages, setPlages] = useState({});
    const [libele, setLibele] = useState('');
    const [libele2, setLibele2] = useState('');
    const [min, setMin] = useState('');
    const [max, setMax] = useState('');
    const [echantillon, setEchantillon] = useState('');
    const [min2, setMin2] = useState('');
    const [max2, setMax2] = useState('');
    const [echantillon2, setEchantillon2] = useState('');
    const [id, setId] = useState('');
    const [open4,setOpen4]=useState(false)
    const handleClose = () => {
      setOpen4(false);
    };
    const handleClickOpen = (id) => {
      setId(id)
      setOpen4(true);

    };
    const handleChange = (e) => {
      const { name, value } = e.target;
      if (name === 'min') {
        setMin(value);
      } else if (name === 'max') {
        setMax(value);
      } else if (name === 'echantillon') {
        setEchantillon(value);
      }
    };
    const handleChange2 = (e) => {
      const { name, value } = e.target;
      if (name === 'min2') {
        setMin2(value);
      } else if (name === 'max2') {
        setMax2(value);
      } else if (name === 'echantillon2') {
        setEchantillon2(value);
      }
    };
  
    const handleAddPlage = () => {
      const id = Object.keys(plages).length + 1;
      setPlages({ ...plages, [id]: [parseInt(min), parseInt(max), parseInt(echantillon)] });
      setMin('');
      setMax('');
      setEchantillon('');
    };
  
    const handleDeletePlage = (id) => {
      const newPlages = { ...plages };
      delete newPlages[id];
      setPlages(newPlages);
    };
    //modifier
    const [plages2, setPlages2] = useState({});
    const [plageToEdit, setPlageToEdit] = useState(null);


  const handleAddPlage2 = () => {
    const id = Object.keys(plages2).length + 1;
    setPlages2({ ...plages2, [id]: [parseInt(min2), parseInt(max2), parseInt(echantillon2)] });
    setMin2('');
    setMax2('');
    setEchantillon2('');
  };

  const handleEditPlage2 = (id) => {
    const plage = plages2[id];
    if (plage) {
      setMin2(plage[0]);
      setMax2(plage[1]);
      setEchantillon2(plage[2]);
      setPlageToEdit(id);
    }
  };

  const handleDeletePlage2 = (id) => {
    const { [id]: _, ...newPlages } = plages2;
    setPlages2(newPlages);
  };

  const handleSubmitUpdate = () => {
    
    if (plageToEdit) {
      // Mettre à jour une plage existante
      setPlages2({
        ...plages2,
        [plageToEdit]: [parseInt(min2), parseInt(max2), parseInt(echantillon2)],
      });

      setPlageToEdit(null);
    } else {
      // Ajouter une nouvelle plage
      handleAddPlage2();
    }
    setMin2('');
    setMax2('');
    setEchantillon2('');
  };
  
    const handleSubmitAdd = () => {
      console.log(plages);
      setDataEchan({libele:libele,plages:plages})
      console.log(dataEchan)
    };

  function CustomToolbar() {
    return (
      <GridToolbarContainer className='flex flex-col items-start justify-start'>
        <div>
        <Box sx={{
                cursor:'pointer',
                width: 135,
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
              }}> <div className='flex items-center justify-center font-semibold' onClick={()=>addEchan()}><FontAwesomeIcon icon={faUserPlus} style={{color: "#000000", margin:"2px"}} /><h1>Nouvel stratégie</h1></div>
                
            </Box>
        </div>
        <GridToolbar />
      </GridToolbarContainer>
    );
  }
  const addEchan = ()=>{
    setDataEchan({})
    setPlages({})
    setOpen2(true)
  }
 
   
  const updateEchan=async(id)=>{
    const response = await fetch(`/strag_echan/${id}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        
      });

      if (response.ok) {
        const data = await response.json();
        setOpen(true)
        setDataEchan(data[0])
        // console.log(dataEchan)
        setPlages2(data[0].plages)
        setLibele2(data[0].libele)
        
        // setnameInput(dataEchan.libele)
      } else {
        console.log('Failed.....')
        setLanched(false)
      }
  }
  const deleteEchan=async(id)=>{
    setOpen3(true)
    const response = await fetch(`/strag_echan/supprimer/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });

      if (response.ok) {
        const data = await response.json();
        if (data.message==='succes'){setSucces(true); setOpen3(false);setOpen4(false);actualiser()}
      } else {
        console.log('Failed.....')
        setOpen3(false)
        setOpen3(false)
        setLanched(false)
      }
    
  }
  

  const actualiser = async () => {
    setLanched(true)  
      const response = await fetch('/strag_echan/liste', {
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
 
 
  // const rows=props.data
  const columns = [
    { field: 'id', headerName: 'ID', headerAlign: 'center',align:'center', width: 50,sortable: false,
    filterable: false,
    editable:false },
    {
      field: 'libele',
      headerName: 'LIBELE',
      align:'center',
      headerAlign: 'center',
      width: 150,
      editable:false
    },
    {
      field: 'plages',
      headerName: 'PLAGES',
      align:'center',
      headerAlign: 'center',
      width: 180,
      renderCell:params=>{
        return(
            Object.values(params.row.plages).map(p=>{ return(
                <h2> min:{p[0]} max:{p[1]} echan:{p[2]} </h2>)
            }

            )
        )
      },
      editable:false
    },
    
    {
        field: 'action',
        headerName: 'ACTIONS',
        width: 150,
        align:'center',
        headerAlign: 'center',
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
              }}> <div className='flex items-center justify-center cursor-pointer font-semibold' ><FontAwesomeIcon icon={faPen} style={{color: "#000000", margin:"2px"}} /><h1 onClick={()=>updateEchan(params.row.id)}>Modifier</h1></div>
                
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
              }}> <FontAwesomeIcon icon={faTrash} style={{color: "#000000", margin:"2px"}} /><h1 className='flex items-center justify-center cursor-pointer font-semibold' onClick={()=>handleClickOpen(params.row.id)}>Supprimer</h1>
                
            </Box>
            </div>)
            
        }
       
    },
  ];

  

  

  

 
  const saveEchan=async(e)=>{ 
    e.preventDefault()
    setOpen2(false)
    setOpen3(true)  
    // setDataEchan({libele:libele,plages:plages})
    const response = await fetch("/strag_echan/ajouter", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body:JSON.stringify({idadmin:user.auth_id,libele:libele,plages:plages,})
      });

      if (response.ok) {
        const data = await response.json();
        if(data.message==='succes'){setSucces(true); setOpen3(false);actualiser()}
        else  {setEchec(true);setOpen3(false)}
        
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
  const id=dataEchan.id
  try {
      const response = await fetch(`/strag_echan/modifier/${id}`, {
        method: ['POST'],
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id:id,idadmin:user.auth_id,libele:libele2,plages:plages2,})
      });
      const data = await response.json();
      setMessage(data.message);
      if(data.message==='succes') {
          setSucces(true)
          setOpen(false)
          setOpen3(false)
          actualiser()
      } // Mettre à jour l'état après avoir reçu les données
    } catch (error) {
      setEchec(true)
      setOpen3(false)
      console.error('Error fetching data:', error);
    }
}

  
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
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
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
      fontSize:18,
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

{dataEchan && Object.entries(dataEchan).length>0 && <Modal open={open} onClose={() =>{ setOpen(false); setMin2(''); setMax2(''); setEchantillon2('');}}>
        <ModalDialog         
            className="frameG"
            variant="solid"
            color='neutral'
        >          
          {/* <div > */}
            <div className='gesuser'>
                <h1 sx={{display:'flex', justifyContent:'center', alignItems:'center'}}> Modification - Stratégie d'échantillonnage</h1>
               {/* <h3 className="message">{message}</h3> */}
                <form  className="form flex justify-center flex-wrap w-full"  onSubmit={update} style={{BoxSizing:'content-box'}} >
                <input
          type="text"
          value={libele2}
          placeholder="Libélé"
          className="mr-2 p-2 border border-gray-300 rounded"
          onChange={e=>setLibele2(e.target.value)}
        />    
                {Object.entries(plages2).map(([id, plage]) => (
        <div key={id} className="mb-4 p-4 border border-gray-300 rounded">
          <span className="mr-4">Min: {plage[0]}</span>
          <span className="mr-4">Max: {plage[1]}</span>
          <span className="mr-4">Échantillon: {plage[2]}</span>
          <input value="Supprimer" type="button" className='cursor-pointer rounded text-center' style={style_button} onClick={() => handleDeletePlage2(id)}/>
            
          
          <input type="button" value="Modifier" style={style_button} className="cursor-pointer p-2 rounded" onClick={() => handleEditPlage2(id)}/>
       
        </div>
      ))}

      <div className="mb-4 p-4 border  border-gray-300 rounded">
        <input
          type="number"
          placeholder="Min"
          name="min2"
          className="mr-2 p-2 w-1/3 border border-gray-300 rounded"
          value={min2}
          onChange={handleChange2}

        />
        <input
          type="number"
          placeholder="Max"
          name="max2"
          className="mr-2 p-2 w-1/3 border border-gray-300 rounded"
          value={max2}
          onChange={handleChange2}
        />
        <input
          type="number"
          placeholder="Échantillon"
          name="echantillon2"
          className="mr-2 p-2 w-1/3 border border-gray-300 rounded"
          value={echantillon2}
          onChange={handleChange2}
        />
        <input type="button"  value={plageToEdit ? 'OK' : 'Ajouter'} onClick={()=>handleSubmitUpdate()} style={style_button} className=" cursor-pointer p-2 rounded"/>        
      </div>
      <input type="submit"   style={style_button} value='Enregistrer' className="flex justify-center items-center cursor-pointer p-2 rounded"/>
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
                <h1 sx={{display:'flex', justifyContent:'center', alignItems:'center'}}>Nouvelle - Stratégie d'échantillonnage</h1>
               {/* <h3 className="message">{message}</h3> */}
               <form  className="form flex flex-wrap w-full"  onSubmit={saveEchan} style={{BoxSizing:'content-box'}} >
               <input
          type="text"
          placeholder="Libélé"
          className="mr-2 p-2 border border-gray-300 rounded"
          onChange={e=>setLibele(e.target.value)}
        />      
                    {Object.entries(plages).map(([id, plage]) => (
        <div key={id} className="mb-4 p-4 border border-gray-300 rounded">
          <span className="mr-4">Min: {plage[0]}</span>
          <span className="mr-4">Max: {plage[1]}</span>
          <span className="mr-4">Échantillon: {plage[2]}</span>
          <input  value="Supprimer" style={style_button} type="button"  onClick={() => handleDeletePlage(id)}/>
            
          
        </div>
      ))}

      <div className="mb-4 p-4 border border-gray-300 rounded">
        <input
          type="number"
          placeholder="Min"
          name="min"
          className="mr-2 p-2 border border-gray-300 rounded"
          value={min}
          onChange={handleChange}
        />
        <input
          type="number"
          placeholder="Max"
          name="max"
          className="mr-2 p-2 border border-gray-300 rounded"
          value={max}
          onChange={handleChange}
        />
        <input
          type="number"
          placeholder="Échantillon"
          name="echantillon"
          className="mr-2 p-2 border border-gray-300 rounded"
          value={echantillon}
          onChange={handleChange}
        />
        <input type="button" value="Ajouter" style={style_button} className="cursor-pointer p-2 rounded" onClick={handleAddPlage}/>
          
        
      </div>

      <input  value=" Enregistrer" style={style_button} type="submit" className="cursor-pointer p-2 rounded"/>
       
      

      <div className="mt-4">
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
          {`Êtes-vous sûr de supprimer cette strategie?`}
        </DialogTitle>
        <DialogActions sx={{display:'flex',flexDirection:"row",justifyContent:'center',alignItems:'center'}}>
        <Button onClick={()=>deleteEchan(id)} 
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



