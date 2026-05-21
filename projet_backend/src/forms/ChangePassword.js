import { ThemeProvider } from "@emotion/react";
import React, {    useState } from "react";
// import './forms.css';
import { useParams, useNavigate } from 'react-router-dom';
import { horizontal, theme, vertical } from "../composants/constantes";
import { Alert, Snackbar } from "@mui/material";
import {  connect, useSelector } from "react-redux";
import { loginSuccess, logout } from "../redux/actions/user.action";


export const ChangePassword=({user})=>{
    // const user = useSelector((state)=>state.userState.user)
    console.log(user)
    const [opasswordInput, setopasswordInput] = useState('');
    const [passwordInput, setpasswordInput] = useState('');
    const [cpasswordInput, setcpasswordInput] = useState('');
    const [message, setMessage] = useState('');
    const [isInit, setisInit] = useState(true);
    const [showAlert, setShowAlert] = useState(false)
    const [showAlertSuccess, setShowAlertSuccess] = useState(false)
    const navigate = useNavigate()
    const { id } = useParams();
    
    const handleChange0 = (e) => {
        setopasswordInput(e.target.value);
    };
    const handleChange1 = (e) => {
        setpasswordInput(e.target.value);
    };
    const handleChange2 = (e) => {
        setcpasswordInput(e.target.value);
        };

    const handlechangeP = async (e) => {
        e.preventDefault();    
        if(verifierMotDePasse(passwordInput)){
            
            const response = await fetch(`/changermdp/${id}`, { 
                method:'POST',
                headers:{'Content-Type':'application/json'},
                body:JSON.stringify({opasswordInput,passwordInput,cpasswordInput})
             });
            if (response.ok) {
                const data=await response.json();
                setMessage(data.message)
                if(data.message=='succes'){
                    navigate(data.next_step)
                    setShowAlertSuccess(true)
                    
                }          
                
            }else{
                console.log('Failed.....')
            } 
        }
        else{
            setShowAlert(true)
        }
    };


    const style_button={
        marginTop:'15px',
        color:'black',
        background:'#FF7900',
        border:'None',
        height:'40px',
        fontWeight:'600',
        fontSize:'25px'
    }
    const verifierMotDePasse = (motDePasse) => {
        const longueurMinimale = 8;
        const contientMinuscule = /[a-z]/.test(motDePasse);
        const contientMajuscule = /[A-Z]/.test(motDePasse);
        const contientChiffre = /\d/.test(motDePasse);
        const contientCaractereSpecial = /[!@#$%^&*()_+[\]{};':"\\|,.<>/?]/.test(motDePasse);
    
        return (
          motDePasse.length >= longueurMinimale &&
          contientMinuscule &&
          contientMajuscule &&
          contientChiffre &&
          contientCaractereSpecial
        );}
    
    return(
        <div className=" app App-header">
        <div className="frame">
            <div className='login'>
                <h1 className="title">Changer le mot de passe</h1>
                <h3 className="message" >{message}</h3>
                <form  className="form" onSubmit={handlechangeP}>
                    <input type="text" value={user.username} /> <br/> 
                    <input type="password" value={opasswordInput} placeholder="Ancien password" onChange={handleChange0} required/> <br/> 
                    <input type="password" value={passwordInput} placeholder="Nouveau password" onChange={handleChange1} required/> <br/> 
                    <input type="password" value={cpasswordInput} placeholder="Confirmer password" onChange={handleChange2} required/> <br/>                    
                    <input  style={style_button} type="submit" value="Confirmer"/>
                </form>               
            </div>
        </div>
        <Snackbar open={showAlert} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} autoHideDuration={4000} onClose={() => { setShowAlert(false) }}>
          <Alert severity="error" color="error"  variant='filled' sx={{color:'white'}} onClose={() => { setShowAlert(false) }}>
            <strong>Le nouveau mot de passe doit contenir 8 caractères, des lettres minuscules et majuscules, des chiffres et des caractères spéciaux</strong>
        </Alert>
        </Snackbar>
        <ThemeProvider theme={theme}>
            <Snackbar open={showAlertSuccess} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} autoHideDuration={4000} onClose={() => { setShowAlertSuccess(false) }}>
            <Alert severity="success" color="primary"  variant='filled' sx={{color:'white'}} onClose={() => { setShowAlertSuccess(false) }}>
                <strong>Mot de passe modifié avec succès</strong>
            </Alert>
            </Snackbar>
        </ThemeProvider>
        </div>
     ); 
}
const mapStateToProps = (state) => ({
    user: state.userState.user,
  });
  
const mapDispatchToProps = (dispatch) => ({
loginUser: (userData) => dispatch(loginSuccess(userData)),
logoutUser: () => dispatch(logout()),
});
  
 
export default connect(mapStateToProps, mapDispatchToProps)(ChangePassword);

