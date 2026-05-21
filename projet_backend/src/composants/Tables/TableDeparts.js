import * as React from 'react';
import { DataGrid, GridToolbar, GridToolbarContainer, frFR } from '@mui/x-data-grid';
import CustomNoRowsOverlay from '../NoRows';
import { ThemeProvider } from '@emotion/react';
import { theme } from '../constantes';
import { grey } from '@mui/material/colors';
import { format } from 'date-fns';


export default  function TableGridDeparts(props) {
 
  
  const [rows,setRows]=React.useState([])
  function CustomToolbar() {
    return (
      <GridToolbarContainer className='flex flex-col items-start justify-start'>
        <div className='flex font-bold flex-wrap w-full'>
          <h2 onClick={changeTableInterneP} className='w-1/4 hover:text-orange-500 focus:bg-red-500'>Sorties Internes</h2>
          <h2 onClick={changeTableExterneP} className='w-1/4 hover:text-orange-500'>Sorties Externes</h2>
          <h2 onClick={changeTableGnocP} className='w-1/4 hover:text-orange-500'>Sorties GNOC</h2>
          <h2 onClick={changeTableFranchiseP} className='w-1/4 hover:text-orange-500'>Sorties Franchises</h2>
        </div>
        <div className='flex text-xl flex-wrap w-full'>
          {props.internes?<h2 onClick={changeTableInterneP} className='w-1/4 hover:text-orange-500 cursor-pointer'>Population : {props.internes.population.length}</h2>:null}
          {props.externes?<h2 onClick={changeTableExterneP} className='w-1/4 hover:text-orange-500 cursor-pointer'>Population : {props.externes.population.length}</h2>:null}
          {props.gnoc?<h2 onClick={changeTableGnocP} className='w-1/4 hover:text-orange-500 cursor-pointer'>Population : {props.gnoc.population.length}</h2>:null}
          {props.franchises?<h2 onClick={changeTableFranchiseP} className='w-1/4 hover:text-orange-500 cursor-pointer'>Population : {props.franchises.population.length}</h2>:null}
        </div>

        <div className='flex text-xl flex-wrap w-full'>
          {props.internes?<h2 onClick={changeTableInterneA} className='w-1/4 hover:text-orange-500 cursor-pointer'>Actives : {props.internes.sorties_actives.length}</h2>:null}
          {props.externes?<h2 onClick={changeTableExterneA} className='w-1/4 hover:text-orange-500 cursor-pointer'>Actives : {props.externes.sorties_actives.length}</h2>:null}
          {props.gnoc?<h2 onClick={changeTableGnocA} className='w-1/4 hover:text-orange-500 cursor-pointer'>Actives : {props.gnoc.sorties_actives.length}</h2>:null}
          {props.franchises?<h2 onClick={changeTableFranchiseA} className='w-1/4 hover:text-orange-500 cursor-pointer'>Actives : {props.franchises.sorties_actives.length}</h2>:null}
        </div>

        <div className='flex text-xl flex-wrap w-full'>
          {props.internes?<h2 onClick={changeTableInterneC} className='w-1/4 hover:text-orange-500 cursor-pointer'>Connectés après départ : {props.internes.connectedafter.length}</h2>:null}
          {props.externes?<h2 onClick={changeTableExterneC} className='w-1/4 hover:text-orange-500 cursor-pointer'>Connectés après départ : {props.externes.connectedafter.length}</h2>:null}
          {props.gnoc?<h2 onClick={changeTableGnocC} className='w-1/4 hover:text-orange-500 cursor-pointer'>Connectés après départ : {props.gnoc.connectedafter.length}</h2>:null}
          {props.franchises?<h2 onClick={changeTableFranchiseC} className='w-1/4 hover:text-orange-500 cursor-pointer'>Connectés après départ : {props.franchises.connectedafter.length}</h2>:null}
        </div>
        <div className='flex text-xl flex-wrap w-full'>
          {props.internes?<h2 onClick={changeTableInterne48} className='w-1/4 hover:text-orange-500 cursor-pointer'>Désactivés après 48H : {props.internes.apres48.length}</h2>:null}
          {props.externes?<h2 onClick={changeTableExterne48} className='w-1/4 hover:text-orange-500 cursor-pointer'>Désactivés après 48H : {props.externes.apres48.length}</h2>:null}
          {props.gnoc?<h2 onClick={changeTableGnoc48} className='w-1/4 hover:text-orange-500 cursor-pointer'>Désactivés après 48H : {props.gnoc.apres48.length}</h2>:null}
          {props.franchises?<h2 onClick={changeTableFranchise48} className='w-1/4 hover:text-orange-500 cursor-pointer'>Désactivés après 48H : {props.franchises.apres48.length}</h2>:null}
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
  function changeTableInterneP(){
    let i=1;
    for (let key in props.internes.population) {
      props.internes.population[key].id = i;
      i++;
    }
    setRows(Object.values(props.internes.population))
  }
  function changeTableInterneA(){
    let i=1;
    for (let key in props.internes.sorties_actives) {
      props.internes.sorties_actives[key].id = i;
      i++;
    }
    setRows(Object.values(props.internes.sorties_actives))
  }
  function changeTableInterneC(){
    let i=1;
    for (let key in props.internes.connectedafter) {
      props.internes.connectedafter[key].id = i;
      i++;
    }
    setRows(Object.values(props.internes.connectedafter))
  }
  function changeTableInterne48(){
    let i=1;
    for (let key in props.internes.apres48) {
      props.internes.apres48[key].id = i;
      i++;
    }
    setRows(Object.values(props.internes.apres48))
  }
  //Externe
  function changeTableExterneP(){
    let i=1;
    for (let key in props.externes.population) {
      props.externes.population[key].id = i;
      i++;
    }
    setRows(Object.values(props.externes.population))
  }
  function changeTableExterneA(){
    let i=1;
    for (let key in props.externes.sorties_actives) {
      props.externes.sorties_actives[key].id = i;
      i++;
    }
    setRows(Object.values(props.externes.sorties_actives))
  }
  function changeTableExterneC(){
    let i=1;
    for (let key in props.externes.connectedafter) {
      props.externes.connectedafter[key].id = i;
      i++;
    }
    setRows(Object.values(props.externes.connectedafter))
  }
  function changeTableExterne48(){
    let i=1;
    for (let key in props.externes.apres48) {
      props.externes.apres48[key].id = i;
      i++;
    }
    setRows(Object.values(props.externes.apres48))
  }

  //GNOC
  function changeTableGnocP(){
    let i=1;
    for (let key in props.gnoc.population) {
        props.gnoc.population[key].id = i;
        i++;
    }
    setRows(Object.values(props.gnoc.population))
  }
  function changeTableGnocA(){
    let i=1;
    for (let key in props.gnoc.sorties_actives) {
        props.gnoc.sorties_actives[key].id = i;
        i++;
    }
    setRows(Object.values(props.gnoc.sorties_actives))
  }
  function changeTableGnocC(){
    let i=1;
    for (let key in props.gnoc.connectedafter) {
        props.gnoc.connectedafter[key].id = i;
        i++;
    }
    setRows(Object.values(props.gnoc.connectedafter))
  }
  function changeTableGnoc48(){
    let i=1;
    for (let key in props.gnoc.apres48) {
        props.gnoc.apres48[key].id = i;
        i++;
    }
    setRows(Object.values(props.gnoc.apres48))
  }


  //Franchises
  function changeTableFranchiseP(){
    let i=1;
    for (let key in props.franchises.population) {
      props.franchises.population[key].id = i;
      i++;
    }
    setRows(Object.values(props.franchises.population))
  }
  function changeTableFranchiseA(){
    let i=1;
    for (let key in props.franchises.sorties_actives) {
      props.franchises.sorties_actives[key].id = i;
      i++;
    }
    setRows(Object.values(props.franchises.sorties_actives))
  }
  function changeTableFranchiseC(){
    let i=1;
    for (let key in props.franchises.connectedafter) {
      props.franchises.connectedafter[key].id = i;
      i++;
    }
    setRows(Object.values(props.franchises.connectedafter))
  }
  function changeTableFranchise48(){
    let i=1;
    for (let key in props.franchises.apres48) {
      props.franchises.apres48[key].id = i;
      i++;
    }
    setRows(Object.values(props.franchises.apres48))
  }

 
  
  const columns = [
    { field: 'LOGIN', headerName: 'LOGIN', width: 100 },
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



