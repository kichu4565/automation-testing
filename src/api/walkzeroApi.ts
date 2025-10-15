
// export class walkzeroApi{
//     baseUrl:string;

//     constructor(){
    //         this.baseUrl ='https://thinq24.walkzero.com/login'
    //     }
    
    //     async loginApi(email:string, password:string){
        //         try{
            //             const response = await axios.post(`${this.baseUrl}/login`,{
                //                 email,
                //                 password
                //             },{
                    //                 headers:{"Content-Type":"application/json"}
                    //             });
                    //             return response.data
                    //         } catch(err:any){
                        //             console.error("API login failed:", err.response?.data || err.message)
                        //             throw err;
                        //         }
                        //     }
                        // }
                        
import axios, { AxiosResponse } from "axios";
import { promise } from "selenium-webdriver";

 export async function getApiRequest(url:string, token?:string):Promise<any> {
    const finalToken = token
                            
    try{
        const response = await axios.get(url,{
            headers:{
                'Authorization':`bearer ${finalToken}`
            }
        })
        if(response.status >= 200 && response.status < 300){
            return response.data
        }else{
            throw new Error(`HTTP error status: ${response.status}`)
        }
    }
    catch(err){
        if(axios.isAxiosError(err)){
            console.error(`Axios error: ${err.message}`)
        }else{
            console.error(`Unexpected error: ${err}`)
        }
    }
}

