export const UPLOADER_FILE = "UPLOADER_FILE"
export const RESET_REDUCER = "RESET_REDUCER"

export const resetUploaderFile = () => ({
    type: RESET_REDUCER,
  }); 

export const uploader_file=(data)=>{return (dispatch)=>dispatch({
    type:UPLOADER_FILE,
    payload:data
})}



       
