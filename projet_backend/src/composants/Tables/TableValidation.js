import * as React from 'react';
import { DataGrid, GridToolbar, GridToolbarContainer, frFR } from '@mui/x-data-grid';
import CustomNoRowsOverlay from '../NoRows';
import { ThemeProvider } from '@emotion/react';
import { theme } from '../constantes';
import { grey } from '@mui/material/colors';
import { Box } from '@mui/material';
import { format } from 'date-fns';
import {useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRotate } from '@fortawesome/free-solid-svg-icons';
import { Button, GlobalStyles } from '@mui/joy';




export default  function TableGridValidation(props) {
    const[rows,setRows]=React.useState(props.data)
    const [lanched,setLanched]=React.useState(false);
    const navigate = useNavigate();
 

  function CustomToolbar() {
    return (
      <GridToolbarContainer className='flex flex-col items-start justify-start'>
        <GridToolbar />
      </GridToolbarContainer>
    );
  }
 
   

  const handleRowDoubleClick = async(params) => {
    // Récupérer l'ID de la ligne sur laquelle l'utilisateur a double-cliqué
    const id = params.row.id;    
      navigate(`/validation/${id}`,{ state: params.row});
   
    
  };
  const actualiser = async () => {
    setLanched(true)  
      const response = await fetch('/validation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json','Authorization': 'Bearer ' + localStorage.getItem('access_token') },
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
    { field: 'id', headerName: 'ID', width: 60,sortable: false,
    filterable: false,
    editable:false },
    {
      field: 'couche',
      headerName: 'COUCHE',
      width: 100,
      renderCell:params=>{
        if(params.row.couche===1) return 'APP'
        if(params.row.couche===2) return 'BD'
        if(params.row.couche===3) return 'OS'
      },
      editable:false
    },
    {
      field: 'type',
      headerName: 'TYPE',
      width: 150,
      editable:false
    },
    {
        field: 'filename',
        headerName: 'FILENAME',
        width: 150,
        editable:false
      },

    {
      field: 'resultat',
      headerName: 'RESULTATS',
      width: 150,
      editable:false
    },
    {
      field: 'effectue_par',
      headerName: 'EFFECTUE PAR',
      width: 150,
      editable:false
    },
    {
      field: 'date_realisation',
      headerName: 'DATE DE REALISATION',
      width: 150,
      valueFormatter:params=>{
        if(params.value!=null){
        const parsedDate = new Date(params.value);
        const formattedDate = format(parsedDate, 'dd/MM/yyyy HH:mm:ss');
        return formattedDate
      }
    }},
    {
        field: 'validation',
        headerName: 'STATUT',
        width: 100,
        renderCell:params=>{
            if(params.row.validation===true) return (<Box sx={{
                width: 60,
                height: 25,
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
              }}> <div className='flex items-center justify-center'><h1>VALIDE</h1></div>
                
            </Box>)
       
            else if(params.row.validation===false && params.row.id_resp===null) return ( <Box sx={{
                width: 60,
                display: 'flex',
                height: 25,
                fontSize:'12px',
                justifyContent:'center',
                alignItems:'center',
                borderRadius:30,
                bgcolor: '#4BB4E6',
                '&:hover': {
                  backgroundColor: '#4BB4E6',
                  opacity: [0.9, 0.8, 0.7],
                },
              }}> <h1 className='flex items-center justify-center'>EN COURS</h1>
                
            </Box>)
             else if(params.row.validation===false && params.row.id_resp!==null) return ( <Box sx={{
              width: 60,
              
              height: 25,
              fontSize:'12px',
              display:'flex',
              justifyContent:'center',
              alignItems:'center',
              borderRadius:30,
              bgcolor: '#FFB4E6',
              '&:hover': {
                backgroundColor: '#FFB4E6',
                opacity: [0.9, 0.8, 0.7],
              },
            }}> <div >REFUSE</div>
              
          </Box>)
        }
       
    },
    {
        field: 'commentaire',
        headerName: 'COMMENTAIRE',
        width: 150,
        
    },
  ];
  
 return(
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
  onRowDoubleClick={handleRowDoubleClick}
  disableVirtualization={true}
  autoHeight
  sx={{    
    padding:2,
    margin:10,
    boxShadow: 3,
    border: 2,
    // width:'100%',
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
 )

}



