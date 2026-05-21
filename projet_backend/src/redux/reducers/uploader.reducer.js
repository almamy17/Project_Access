import { RESET_REDUCER, UPLOADER_FILE} from "../actions/uploader.action";

const initialState={
    uploader:null,
};
export default function uploaderReducer(state=initialState, action){
    switch(action.type){
        case UPLOADER_FILE:
            return {
                ...state,
                uploader:action.payload}
        case RESET_REDUCER:
            return initialState; 
       
        default:
            return state
    }
}