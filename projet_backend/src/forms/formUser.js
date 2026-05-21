import * as React from 'react';

import Modal from '@mui/joy/Modal';
import ModalDialog from '@mui/joy/ModalDialog';

import Typography from '@mui/joy/Typography';
import { useState } from 'react';

export default function UserDialog(props) {
  const [open, setOpen] = React.useState(props.open);
  const [nameInput, setnameInput] = React.useState(props.datauser?.nom);
  const [firstnameInput, setfirstnameInput] = useState(props.datauser?.prenom);
  const [emailInput, setemailInput] = useState(props.datauser?.email);
  const [telephoneInput, settelephoneInput] = useState(props.datauser?.telphone);
  const [departementInput, setdepartementInput] = useState(props.datauser?.departement);
  const [roleInput, setroleInput] = useState(props.datauser?.role);
  const [message, setMessage] = useState('');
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
 const update=async()=>{
    const id=props.dataUser.id
    try {
        const response = await fetch(`/user/modifier/${id}`, {
          method: ['GET','POST'],
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id:id,nom:nameInput,prenom:firstnameInput,telephone:telephoneInput,email:emailInput,departement:departementInput,role:roleInput})
        });
        const data = await response.json();
        setMessage(data.message);
        if(message==='succes') console.log('Succes') // Mettre à jour l'état après avoir reçu les données
      } catch (error) {
        console.error('Error fetching data:', error);
      }
 }
  return (
    <React.Fragment>
     
      <Modal open={open} onClose={() => setOpen(false)}>
        <ModalDialog
          aria-labelledby="basic-modal-dialog-title"
          sx={{ maxWidth: 500 }}
        >
          <Typography id="basic-modal-dialog-title" component="h2">
            Modifier utilisateur
          </Typography>
          
          <div className="frameG">
            <div className='gesuser'>
                <h1 className='title'>Bienvenue</h1>
               <h3 className="message">{message}</h3>
                <form  className="form flex flex-wrap w-full"  onSubmit={update} style={{BoxSizing:'content-box'}} >
                    <div className='w-1/2'>
                    <input   className="m-2" type="text" value={nameInput} placeholder="Nom" onChange={e=>setnameInput(e.target.value)} required/> 
                    </div>
                    <div className='w-1/2'>
                    <input className="m-2" type="text" value={firstnameInput} placeholder="Prénom" onChange={e=>setfirstnameInput(e.target.value)} required/> 
                    </div>
                   <div className='w-1/2'>
                   <input  className="m-2" type="email" value={emailInput} placeholder="Email" onChange={e=>setemailInput(e.target.value)} required/> 
                   </div>
                   <div className='w-1/2'>
                    <input className="m-2"  type="text" value={telephoneInput} placeholder="Téléphone" onChange={e=>settelephoneInput(e.target.value)} required/> 
                   </div>
                    <div className='w-1/2'>
                    <input className="m-2" type="text" value={departementInput} placeholder="Département" onChange={e=>setdepartementInput(e.target.value)} required/> 
                    </div>
                    <div className='w-1/2'>
                    <select className="m-2"  placeholder="Rôle" value={roleInput} onChange={e=>setroleInput(e.target.value)}required>
                      <option value='controleur'>Contrôleur interne</option>
                      <option value='responsable'>Responsable contrôleur</option>
                    </select><br/>
                    </div>
                    <div>
                    <input  type='reset' style={{backgroundColor:'red',}} onClick='' value="Annuler"/>
                    <input  style={style_button} type="submit" value="Se connecter"/>
                    </div>
                </form>
            </div>
        </div>
        </ModalDialog>
      </Modal>
    </React.Fragment>
  );
}