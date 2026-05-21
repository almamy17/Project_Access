import axios from "axios";

export const LOGOUT = "LOGOUT"
export const LOGIN_SUCCESS = "LOGIN_SUCCESS"

// export const check_login=()=>{
//     return(dispatch)=>{ 
//         return axios.get('/check_login').then ((res) => {
//             dispatch({type:'LOGIN_SUCCESS',payload:res.data});
//         });
        
//     }
// }
export const loginSuccess = (userData) => ({
    type: 'LOGIN_SUCCESS',
    payload: userData,
  });

export const logout=()=>{
    return {type:'LOGOUT'};
};        
