import { MATCHER_FILE, RESET_REDUCER} from "../actions/matcher.action";

const initialState={
    matcher:null
};
export default function matcherReducer(state=initialState, action){
    switch(action.type){
        case MATCHER_FILE:
            return {
                ...state,
                matcher:action.payload,...state.matcher}
        
            case RESET_REDUCER:
                return initialState; 
       
        default:
            return state
    }
}