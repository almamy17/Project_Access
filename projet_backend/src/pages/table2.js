import React, { useState } from 'react';
import { Alert, Grid, Paper, Snackbar, ThemeProvider, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { matcher_file } from '../redux/actions/matcher.action';
import { horizontal, theme, vertical } from '../composants/constantes';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons';
import { CircularProgress } from '@mui/joy';

const  ExampleComponent=(props)=> {
  // Votre dictionnaire de dictionnaire
//   const data = {
//     'extraction_brute': {'LOGIN': 'LOGIN', 'CUID': 'CUID', 'NOM': 'NOM', 'NOM_COMPLET': 'NOM', 'PRENOMS': 'PRENOMS', 'PROFIL': 'PROFIL', 'STATUT': 'STATUT', 'DATE_CREATION': 'DATE_CREATION', 'DATE_DE_DERNIERE_CONNEXION': 'DATE_DE_DERNIERE_CONNEXION', 'DATE_DESACTIVATION': 'DATE_DESACTIVATION'},
//     'extraction_precedente': {'LOGIN': 'LOGIN', 'CUID': 'CUID', 'NOM': 'NOM', 'NOM_COMPLET': 'NOM', 'PRENOMS': 'PRENOMS', 'PROFIL': 'PROFIL', 'STATUT': 'STATUT', 'DATE_CREATION': 'DATE_CREATION', 'DATE_DE_DERNIERE_CONNEXION': 'DATE_DE_DERNIERE_CONNEXION', 'DATE_DESACTIVATION': 'DATE_DESACTIVATION'},
//     'sortie_interne_OCI': {'NOM': 'Nom', 'PRENOMS': 'Prénoms', 'DATE_DEPART': 'Date de départ société', 'Login AD': 'Login AD', 'CUID': 'CUID', 'NOM_COMPLET': 'Display Name'},
//     'sortie_externe': {'CUID': 'CuID', 'Login AD': 'Login AD', 'PRENOMS': 'Prenom', 'NOM': 'Nom', 'DATE_DEPART': 'FormatEndDate'},
//     'sortie_franchise': {'CUID': 'CuID', 'Login AD': 'Login AD', 'PRENOMS': 'Prenom', 'NOM': 'Nom', 'DATE_DEPART': 'FormatEndDate'},
//     'sortie_GNOC': {'CUID': 'CuID', 'Login AD': 'Login AD', 'PRENOMS': 'Prenom', 'NOM': 'Nom', 'DATE_DEPART': 'FormatEndDate'},
//     'politique_mot_de_passe': {}
//   };
    const [data,setData]=useState(props.data)
    const [colonnes,setColonnes]=useState(props.colonnes)
    const [sheetList,setSheetList]=useState(props.sheetList)
    const dispatch = useDispatch()
    const data_matching = useSelector((state) => state.matcherState.matcher)
    const data_file_uploaded = useSelector((state) => state.uploaderState.uploader)
    const [succes,setSucces]=useState(false)
    const [lanched,setLanched]=useState(false)
    const [msgError, setMsgError] = useState(true)
    const [showError, setShowError] = useState(true)
    const handleSelectChange = (column, key, value) => {
    setData(prevSelectedValues => ({
      ...prevSelectedValues,
      [column]: {
        ...prevSelectedValues[column],
        [key]: value
      }
      
    }))};
    const handleSubmit2= async (e)=>{
        e.preventDefault();
        
        const data2={
            feuilles: props.correspondance,
            colonnes: data,
            sheetListSave:props.sheetList,
            colonnes_all:props.colonnes

        }
        dispatch(matcher_file(data2))
        if(data_matching){ 
        try{
            setLanched(true)
            const response = await fetch('/saveCorrespondance', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({filename:data_file_uploaded.filename,couche:data_file_uploaded.couche,feuilles:data2.feuilles, colonnes:data2.colonnes})
            })
            if (response.ok) {
              const data=await response.json()
              if(data.message=='succes'){
                setSucces(true)
                setLanched(false)
              }
              if (data.error)  {setMsgError(data.error);setShowError(true);setLanched(false)}              
            }
          }
        catch (error) {
         console.log(error)
         setLanched(false)
      }  
    }     
    }
  return (
    <form onSubmit={handleSubmit2}>

    <div className=' flex  m-5 justify-center items-center'>
    <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
      {Object.entries(data).map(([rowKey, rowData]) => (
          <Grid item  xs={2} sm={4} md={4}   key={rowKey}>
           <ThemeProvider theme={theme}>
          <Paper sx={{ border:2, borderColor:'#FF7900', fontSize:15, padding:3}} variant="outlined" square  elevation={0} >
            <Typography  sx={{fontWeight:600}} className='flex items-center justify-center' variant="h6">{rowKey}</Typography>
            {Object.entries(rowData).map(([colKey, value]) => (
                <div className='flex flex-row'>
                <Typography sx={{fontWeight:600}} variant="body1" key={colKey}>
                {colKey}:
              </Typography>
              <select   className='w-40 max-w-full truncate' key={`${colKey}-${value}`} value={data[rowKey][colKey]?data[rowKey][colKey]:'-'} onChange={e => handleSelectChange(rowKey, colKey, e.target.value)}>
                <option key="none" value="-">-</option>
                {Object.entries(colonnes[props.correspondance[rowKey]]).map(
                    ([optionKey,optionValue])=>(
                        <option key={optionKey} selected={optionValue===value}>{optionValue}</option>
                        )
                        )}
              </select>
              </div>
            ))}
          </Paper>
          </ThemeProvider>
        </Grid>
      ))}
    </Grid>
    
  </div>
  <div className='flex  items-center justify-center m-5'>
        {Object.entries(data).length > 0 && <button type='submit' className=" flex items-center justify-center bg-orange-500 h-10 w-30 text-2xl font-semibold mt-5 text-white py-2 px-4 rounded-md">
        {lanched===false?<FontAwesomeIcon icon={faCircleCheck} style={{color: "#fff", margin:"2px"}} />:<CircularProgress style={{ margin: '20px', color: "#FF7900" }}/>}
          Valider Colonnes
        </button>}
        </div>
        <ThemeProvider theme={theme}>
          <Snackbar open={succes} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} autoHideDuration={2000} onClose={() => { setSucces(false) }}><Alert severity="success" variant='filled' sx={{ color: 'white' }} color="primary" onClose={() => { setSucces(false) }}>
            Validé avec succès
          </Alert>
          </Snackbar>
        </ThemeProvider>
        <ThemeProvider theme={theme}>
        <Snackbar open={showError} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} autoHideDuration={5000} onClose={() => { setShowError(false) }}>
            <Alert severity="error" color="error"  variant='filled' sx={{color:'white'}} onClose={() => { setShowError(false) }}>
              <strong>{msgError}</strong>
            </Alert>
      </Snackbar>
      </ThemeProvider>
</form>
  );
}

export default ExampleComponent;
