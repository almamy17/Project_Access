import { LOGIN_SUCCESS, LOGOUT } from "../actions/user.action";

const initialState={
    user:null
};
export default function userReducer(state=initialState, action){
    switch(action.type){
        case LOGIN_SUCCESS:
            return {
                ...state,
                user: action.payload, // Mettre à jour l'utilisateur après la connexion
            };
        case LOGOUT:
            return {
                ...state,
            user: null, 
            }
        default:
            return state
    }
}