import React, {    useState } from "react";
// import './forms.css';
import { useParams, useNavigate } from 'react-router-dom';

export default function ResetPassword(){
    
    const [passwordInput, setpasswordInput] = useState('');
    const [cpasswordInput, setcpasswordInput] = useState('');
    const [message, setMessage] = useState('');
    const [isInit, setisInit] = useState(true)

    const navigate = useNavigate()
    const { token } = useParams();
    

    const handleChange1 = (e) => {
        setpasswordInput(e.target.value);
    };
    const handleChange2 = (e) => {
        setcpasswordInput(e.target.value);
        };

    const handlereset = async (e) => {
        e.preventDefault();    
        const response = await fetch(`/reset_password/${token}`, { 
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({passwordInput,cpasswordInput})
         });
        if (response.ok) {
            console.log('token')
            const data=await response.json();
            setMessage(data.message)
            if(message.includes('15')) setisInit()           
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
                <h1 className="title">Réinitialisation de mot de passe</h1>
                {isInit ? <h3 style={{color:'white', fontSize:'18px'}}>{message}</h3>:<h3 className="message" >{message}</h3>}
                <form  className="form" onSubmit={handlereset}>
                    <input type="password" value={passwordInput} placeholder="Nouveau password" onChange={handleChange1} required/> <br/> 
                    <input type="password" value={cpasswordInput} placeholder="Confirmer password" onChange={handleChange2} required/> <br/>                    
                    <input  style={style_button} type="submit" value="Confirmer"/>
                </form>               
            </div>
        </div>
        </div>
    );
}


