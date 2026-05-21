import * as React from 'react';
import { DataGrid, GridToolbar, GridToolbarContainer, frFR } from '@mui/x-data-grid';
import CustomNoRowsOverlay from '../NoRows';
import { ThemeProvider } from '@emotion/react';
import { theme } from '../constantes';
import { grey } from '@mui/material/colors';
import { format } from 'date-fns';


export default  function TableGridCreation(props) {
 
  
  const [rows,setRows]=React.useState([])
  function CustomToolbar() {
    return (
      <GridToolbarContainer className='flex flex-col items-start justify-start'>
        <div>
          {props.data?<h2 onClick={changeTablePopu} className='hover:text-orange-500 cursor-pointer'>Population : {props.data.length}</h2>:null}
          {props.echan?<h2 onClick={changeTableEchan} className='hover:text-orange-500 cursor-pointer'>Echantillonnage : {props.echan.length}</h2>:null}
        </div>
        <GridToolbar  csvOptions={{
            // fileName: 'customerDataBase',
            delimiter: ';',
            utf8WithBom: true,
          }} />
      </GridToolbarContainer>
    );
  }
  function changeTablePopu(){
    for (let key in props.data) {
      props.data[key].id = key;
    setRows(props.data)
    }
  setRows(Object.values(props.data))
  }
  
  function changeTableEchan(){
    for (let key in props.echan) {
      props.echan[key].id = key;
    }
    setRows(Object.values(props.echan))
    

  }
 
  
  const columns = [
    { field: 'LOGIN', headerName: 'LOGIN', width: 200 },
    {
      field: 'NOM',
      headerName: 'NOM',
      width: 150,
    },
    {
      field: 'PRENOMS',
      headerName: 'PRENOMS',
      width: 150,
    },

    {
      field: 'STATUT',
      headerName: 'STATUT',
      width: 150,
    },
    {
      field: 'DATE_CREATION',
      headerName: 'DATE DE CREATION',
      width: 220,
      valueFormatter:params=>{
        if(params.value!=null){
          const parsedDate = new Date(params.value);
        const formattedDate = format(parsedDate, 'dd/MM/yyyy');
        return formattedDate
        }
        
      }
    },
  ];
  
 return(
  <ThemeProvider theme={theme}>
  <DataGrid
  columns={columns}
  rows={rows}
  slots={{ toolbar: CustomToolbar ,noRowsOverlay: CustomNoRowsOverlay}}
  disableColumnMenu={true}
  disableVirtualization={true}
  autoHeight
  sx={{    
    padding:3,
    boxShadow: 3,
    border: 2,
    margin:5,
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
 )

}



