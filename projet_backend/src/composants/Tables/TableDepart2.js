import * as React from 'react';
import { DataGrid, GridToolbar, GridToolbarContainer, frFR } from '@mui/x-data-grid';
import CustomNoRowsOverlay from '../NoRows';
import { ThemeProvider } from '@emotion/react';
import { theme } from '../constantes';
import { grey } from '@mui/material/colors';
import { format } from 'date-fns';


export default  function TableGridDeparts2(props) {
 
  
  const [rows,setRows]=React.useState([])
  function CustomToolbar() {
    return (
      <GridToolbarContainer className='flex flex-col items-start justify-start'>
        <div className='flex justify-center items-center font-bold '>
          <h2 onClick={changeTableAll} className='hover:text-orange-500 focus:bg-red-500 cursor-pointer'>Sorties : {Object.entries(props.population).length}</h2>
        </div>
      
        <GridToolbar  csvOptions={{
            // fileName: 'customerDataBase',
            delimiter: ';',
            utf8WithBom: true,
          }} />
      </GridToolbarContainer>
    );
  }
   //ALL 
  function changeTableAll(){
    let i=1;
    for (let key in props.population) {
      props.population[key].id = i;
      i++;
    }
    setRows(Object.values(props.population))
  }
  

 
  
  const columns = [
    { field: 'LOGIN', headerName: 'LOGIN', width: 200 },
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
      field: 'DATE_DE_DERNIERE_CONNEXION',
      headerName: 'DATE DE DERNIERE CONNEXION',
      width: 260,
      valueFormatter:params=>{
        if(params.value!=null){
          const parsedDate = new Date(params.value);
        const formattedDate = format(parsedDate, 'dd/MM/yyyy');
        return formattedDate
        }
      }
    },
    {
        field: 'DATE_DESACTIVATION',
        headerName: 'DATE DE DESATIVATION',
        width: 240,
        valueFormatter:params=>{
          if(params.value!=null){
            const parsedDate = new Date(params.value);
          const formattedDate = format(parsedDate, 'dd/MM/yyyy');
          return formattedDate
          }
        }
      },
      {
        field: 'DATE_DEPART',
        headerName: 'DATE DE DEPART',
        width: 220,
        valueFormatter:params=>{
          if(params.value!=null){
            const parsedDate = new Date(params.value);
          const formattedDate = format(parsedDate, 'dd/MM/yyyy');
          return formattedDate
          }
        }
      },
      {
        field: 'lot',
        headerName: 'LOT',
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



