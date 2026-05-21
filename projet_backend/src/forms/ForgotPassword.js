import React, {    useState } from "react";
// import './forms.css';
import { useNavigate } from 'react-router-dom';

export default function ForgotPassword(){
    
    const [emailInput, setemailInput] = useState('');
    const [message, setMessage] = useState('Veuillez entrer votre email. Vous recevrez un lien de reinitialisation de mot de passe qui expirera dans 15 minutes.');
    const [isInit, setisInit] = useState(true)

    const navigate = useNavigate()
    

    const handleChange = (e) => {
    setemailInput(e.target.value);
    };
    

   

    const handleforgot = async (e) => {
        e.preventDefault();    
        const response = await fetch('/forgot_password', { 
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({emailInput})
         });
        
        if (response.ok) {
            const data=await response.json();
            setMessage(data.message)
            if(!message.includes("15")) setisInit(false)
            navigate(data.next_step)
             
                                
        }else{
            console.log('Failed.....')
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
    
    return(
        <div className="app App-header">
            <div className="frame">
                <div className='login'>
                    <h1 className="title">Mot de passe oublié?</h1>
                    {isInit ? <h3 style={{color:'white', fontSize:'18px'}}>{message}</h3>:<h3 className="message" >{message}</h3>}
                    <form  className="form" onSubmit={handleforgot}>
                        <input type="email" value={emailInput} placeholder="Email" onChange={handleChange} required/> <br/>                    
                        <input  style={style_button} type="submit" value="Envoyer"/>
                    </form>               
                </div>
            </div>
        </div>
    );
}


