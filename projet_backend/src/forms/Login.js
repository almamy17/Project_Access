import React, {    useEffect, useState } from "react";
import './forms.css';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { connect, useDispatch, useSelector } from "react-redux";
import {  loginSuccess } from "../redux/actions/user.action";
import { Backdrop, CircularProgress } from "@mui/material";


export  function Login({ loginUser }){
    
    const [usernameInput, setusernameInput] = useState('');
    const [passwordInput, setpasswordInput] = useState('');
    const [message, setMessage] = useState('');
    const [loading , setLoading ] = useState(false);
    const dispatch = useDispatch();
    // const [loggedIn, setLoggedIn] = useState(false);
    const navigate = useNavigate()
       
    // const dispatch = useDispatch();

    const handleChange1 = (e) => {
    setusernameInput(e.target.value);
    };
    const handleChange2 = (e) => {
        setpasswordInput(e.target.value);
        };

    // const handleCheck = () => {
    //     // Effectuez la logique de connexion ici
    //     dispatch(check_login());    
    // }
    const handleLogin = async (e) => {
        e.preventDefault(); 
        try{           
            setLoading(true);   
                const response = await fetch('/login', { 
                    method:'POST',
                    headers:{'Content-Type':'application/json'},
                    body:JSON.stringify({"usernameInput":usernameInput,"passwordInput":passwordInput})
                 });                
                if (response.ok) {
                    const data=await response.json();
                    setMessage(data.message)
                    if(data.message==='succes'){
                        // handleCheck();
                        if (data.access_token) {
                            localStorage.setItem('access_token', data.access_token);
                        }
                        if (data.refresh_token) {
                            localStorage.setItem('refresh_token', data.refresh_token);
                        }
                        const userData={logged_in:data.logged_in,auth_id:data.auth_id,username:data.username,name:data.name,role:data.role}
                        loginUser(userData)
                        navigate(data.next_step)
                        // setShouldNavigate(true)                        
                    }                             
                }else{
                    console.log('Failed.....')
                }
        }
    catch (error) {
        // Gérer les erreurs en cas de problème de communication avec le serveur
        console.error('Erreur lors de la vérification de la connexion', error);
      } finally {
        // Quelle que soit la réponse du serveur (réussie ou échouée), on arrête le chargement
        setLoading(false);
      }
        }
   
    if(loading){
        return (<Backdrop open={loading} sx={{ zIndex: (theme) => theme.zIndex.modal + 1 }}>
        {/* <CircularProgress sx={{ color: '#FF7900' }} /> */}
        <lord-icon
        loading="lazy"
        trigger="loop"
        src="/wired-outline-334-loader-5.json"
        style={{  width: '75px', height: '75px',}}
      ></lord-icon>
    </Backdrop>)
    }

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
    // const style_message={
    //     fontSize:"15px",
    //     color:'red',
    //     magin:'initial',
    //     fontWeight:'initial',
    //     maxWidth:'250px',
       
    // }
  
    return(
    <div className="app App-header">      
        <div className="frame">
            <div className='login'>
                <h1 className='title'>Bienvenue</h1>
               <h3 className="message">{message}</h3>
                <form  className="form " style={{BoxSizing:'content-box'}} onSubmit={handleLogin}>
                    <input  type="text" value={usernameInput} placeholder="Username" onChange={handleChange1} required/> <br/>
                    <input type="password" value={passwordInput} placeholder="Password" onChange={handleChange2} required/> <br/>
                    <input  style={style_button} type="submit" value="Se connecter"/>
                </form>
                {/* <a href="#"style={{fontSize:'20px',fontWeight:'initial',color:'white'}}>Mot de passe oublié?</a> */}
                <Link to="/forgot_password" style={{fontSize:'20px',fontWeight:'initial',color:'white'}}>Mot de passe oublié?</Link>
            </div>
        </div>
        
    </div>
    );
}
const mapDispatchToProps = (dispatch) => ({
    loginUser: (userData) => dispatch({ type: 'LOGIN_SUCCESS', payload: userData }),
  });
  export default connect(null, mapDispatchToProps)(Login);