import * as React from 'react';
import { DataGrid, GridToolbar, GridToolbarContainer, frFR } from '@mui/x-data-grid';
import CustomNoRowsOverlay from '../NoRows';
import { ThemeProvider } from '@emotion/react';
import { theme } from '../constantes';
import { grey } from '@mui/material/colors';
import { Box } from '@mui/material';
import { format } from 'date-fns';
import {useLocation, useNavigate, useParams } from 'react-router-dom';
import { DashboardLayout } from '../Layout';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleLeft, faRotate } from '@fortawesome/free-solid-svg-icons';




export default  function TableGridHistorique(props) {
    
    const [lanched,setLanched]=React.useState(false);
    const location=useLocation()
    const controlData = location.state?.data;
    const[rows,setRows]=React.useState(controlData)
    const navigate = useNavigate();
    const {type} = useParams(); 
 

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
    navigate(`/historiques/${params.row.type}/${id}`,{ state: {data:params.row, title:controlData.title,iconname:controlData.iconname}});
   
    
  };
  const actualiser = async () => {
    setLanched(true) 
    
      const response = await fetch('/gethistorique', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' ,'Authorization': 'Bearer ' + localStorage.getItem('access_token') },
        body:JSON.stringify({type:type})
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
  
 
 
//   const rows=props.data
  const columns = [
    { field: 'id', headerName: 'ID', width: 30,sortable: false,
    filterable: false,
    align:'center',  headerAlign: 'center',
    editable:false },
    {
      field: 'couche',
      headerName: 'COUCHE',
      width: 115,
      align:'center',  headerAlign: 'center',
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
      width: 75,
      align:'center',  headerAlign: 'center',
      editable:false
    },
    {
        field: 'filename',
        headerName: 'FILENAME',
        align:'center',  headerAlign: 'center',
        width: 120,
        editable:false
      },

    {
      field: 'resultat',
      headerName: 'RESULTATS',
      align:'center',  headerAlign: 'center',
      width: 130,
      editable:false
    },
    {
      field: 'effectue_par',
      headerName: 'EFFECTUE PAR',
      align:'center',  headerAlign: 'center',
      width: 180,
      editable:false
    },
    {
      field: 'date_realisation',
      headerName: 'DATE DE REALISATION',
      align:'center',  headerAlign: 'center',
      width: 220,
      valueFormatter:params=>{
        const parsedDate = new Date(params.value);
        const formattedDate = format(parsedDate, 'dd/MM/yyyy HH:mm:ss');
        return formattedDate
      }
    },
    {
        field: 'validation',
        headerName: 'STATUT',
        width: 100,
        align:'center',  headerAlign: 'center',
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
        field: 'valide_par',
        headerName: 'VALIDER PAR',
        align:'center',  headerAlign: 'center',
        width: 150,
        
    },
    {
        field: 'date_validation',
        headerName: 'DATE DE VALIDATION',
        align:'center',  headerAlign: 'center',
        width: 200,
        valueFormatter:params=>{
            const parsedDate = new Date(params.value);
            const formattedDate = format(parsedDate, 'dd/MM/yyyy HH:mm:ss');
            return formattedDate
          }
        
    },
    {
        field: 'commentaire',
        headerName: 'COMMENTAIRE',
        align:'center',  headerAlign: 'center',
        width: 180,
        
    },
  ];
  const goBack = () => { window.history.back() }
 return(
    <DashboardLayout>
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
    padding:3,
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
<div className='flex justify-center items-center m-4'><button onClick={goBack} className=" flex items-center justify-center bg-orange-500 h-10 w-30 text-2xl font-semibold mt-3 text-white p-2 m-2 rounded-md">
<FontAwesomeIcon icon={faCircleLeft} style={{color: "#fff", margin:"2px"}} />
          Retour
        </button></div>
</ThemeProvider>
</DashboardLayout>
 )

}



