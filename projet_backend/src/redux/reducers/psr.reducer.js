import {PSR} from "../actions/psr.action";

const initialState={
    psr:null
};
export default function psrReducer(state=initialState, action){
    switch(action.type){
        case PSR:
            return {
                ...state,
                psr:action.payload,...state.psr}
       
        default:
            return state
    }
}