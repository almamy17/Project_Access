export const PSR = "PSR"


export const psr_a=(data)=>{
     return (dispatch)=>{
        dispatch({
            type:PSR,
            payload: data
        })
    }
}

       
