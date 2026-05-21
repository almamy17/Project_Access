export const MATCHER_FILE = "MATCHER_FILE"
export const RESET_REDUCER="RESET_REDUCER"

export const matcher_file=(data)=>{
     return (dispatch)=>{
        dispatch({
            type:MATCHER_FILE,
            payload: data
        })
    }
}

export const resetMatcherFile = () => ({
    type: RESET_REDUCER,
  }); 

       
