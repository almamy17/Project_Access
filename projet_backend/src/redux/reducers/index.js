import { combineReducers } from "redux";
import matcherReducer from "./matcher.reducer";
import uploaderReducer from "./uploader.reducer";
import psrReducer from "./psr.reducer";
import userReducer from "./user.reducer";

export default combineReducers({
    userState:userReducer,
    matcherState:matcherReducer,
    uploaderState:uploaderReducer,
    psrState:psrReducer

});
