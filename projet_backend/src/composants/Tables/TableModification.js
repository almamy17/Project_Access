import * as React from 'react';
import { DataGrid, GridToolbar, GridToolbarContainer, GridToolbarExport, frFR } from '@mui/x-data-grid';
import CustomNoRowsOverlay from '../NoRows';
import { ThemeProvider } from '@emotion/react';
import { theme } from '../constantes';
import { grey } from '@mui/material/colors';



export default  function TableGridModification(props) {
 
  
  const [rows,setRows]=React.useState([])
  function CustomToolbar() {
    return (
      <GridToolbarContainer className='flex flex-col items-start justify-start'>
        <div>
          {props.data?<h2 onClick={changeTablePopu} className='hover:text-orange-500 cursor-pointer'>Population : {props.data.length}</h2>:null}
        </div>
        <GridToolbar  csvOptions={{
            // fileName: 'customerDataBase',
            delimiter: ';',
            utf8WithBom: true,
          }} />
        {/* <GridToolbarExport csvOptions={{
            // fileName: 'customerDataBase',
            delimiter: ';',
            utf8WithBom: true,
          }} /> */}
        

      </GridToolbarContainer>
    );
  }
   
  function changeTablePopu(){
    for (let key in props.data) {
      props.data[key].id = key;
    }
    setRows(Object.values(props.data))
    

  }
 
  
  const columns = [
    { field: 'LOGIN',  align:'center',  headerAlign: 'center',headerName: 'LOGIN', width: 100 },
    {
      field: 'NOM',
      headerName: 'NOM',
      align:'center',  headerAlign: 'center',
      width: 150,
    },
    {
      field: 'PRENOMS',
      headerName: 'PRENOMS',
      align:'center',  headerAlign: 'center',
      width: 150,
    },

    {
      field: 'STATUT',
      headerName: 'STATUT',
      align:'center',  headerAlign: 'center',
      width: 100,
    },
    {
      field: 'OLD_PROFIL',
      align:'center',  headerAlign: 'center',
      headerName: 'ANCIEN PROFIL',
      width: 220,
    },
    {
        field: 'NEW_PROFIL',
        headerName: 'NOUVEAU PROFIL',
        align:'center',  headerAlign: 'center',
        width: 220,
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
 )

}



