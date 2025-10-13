import axios from "axios";

export class walkzeroApi{
    baseUrl:string;

    constructor(){
        this.baseUrl ='https://thinq24.walkzero.com/login'
    }

    async loginApi(email:string, password:string){
        try{
            const response = await axios.post(`${this.baseUrl}/login`,{
                email,
                password
            },{
                headers:{"Content-Type":"application/json"}
            });
            return response.data
        } catch(err:any){
            console.error("API login failed:", err.response?.data || err.message)
            throw err;
        }
    }
}