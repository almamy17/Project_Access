import * as React from 'react';
import { DataGrid, GridToolbar, GridToolbarContainer, frFR } from '@mui/x-data-grid';
import CustomNoRowsOverlay from '../NoRows';
import { ThemeProvider } from '@emotion/react';
import { theme } from '../constantes';
import { grey } from '@mui/material/colors';



export default  function TableGridDupliques(props) {
 
  
  const [rows,setRows]=React.useState([])
  function CustomToolbar() {
    return (
      <GridToolbarContainer className='flex flex-col items-start justify-start'>
        <div className='flex text-xl flex-wrap w-full'>
          {props.population?<h2 onClick={changeTableDupliques} className='w-1/5 hover:text-orange-500 cursor-pointer'>Dupliqués : {props.population.length}</h2>:null}
          {props.loginUsers?<h2 onClick={changeTableCmpteUsers} className='w-2/5 hover:text-orange-500 cursor-pointer'>Comptes appartenant à plusieurs users: {props.loginUsers.length}</h2>:null}
          {props.userLogins?<h2 onClick={changeTableUserCmptes} className='w-2/5 hover:text-orange-500 cursor-pointer'>Users ayant plusieurs comptes: {props.userLogins.length}</h2>:null}
          {props.idemName?<h2 onClick={changeTableIdemName} className='w-2/5 hover:text-orange-500 cursor-pointer'>Existence de prénoms communs: {props.idemName.length}</h2>:null}
        </div>
        <GridToolbar  csvOptions={{
            // fileName: 'customerDataBase',
            delimiter: ';',
            utf8WithBom: true,
          }} />
      </GridToolbarContainer>
    );
  }
   //Internes 
  function changeTableDupliques(){
    let i=1;
    for (let key in props.population) {
      props.population[key].id = i;
      i++;
    }
    setRows(Object.values(props.population))
  }
  function changeTableCmpteUsers(){
    let i=1;
    for (let key in props.loginUsers) {
      props.loginUsers[key].id = i;
      i++;
    }
    setRows(Object.values(props.loginUsers))
  }
  function changeTableUserCmptes(){
    let i=1;
    for (let key in props.userLogins) {
        props.userLogins[key].id = i;
      i++;
    }
    setRows(Object.values(props.userLogins))
  }
  function changeTableIdemName(){
    let i=1;
    for (let key in props.idemName) {
        props.idemName[key].id = i;
      i++;
    }
    setRows(Object.values(props.idemName))
  }
  
 
  
  const columns = [
    { field: 'LOGIN2', headerName: 'LOGIN', width: 200 },
    {
      field: 'NOM',
      headerName: 'NOM',
      width: 120,
    },
    {
      field: 'PRENOMS',
      headerName: 'PRENOMS',
      width: 150,
    },

    {
      field: 'STATUT',
      headerName: 'STATUT',
      width: 120,
    },
    {
        field: 'PROFIL',
        headerName: 'PROFIL',
        width: 120,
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



