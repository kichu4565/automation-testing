import axios from "axios";
import { getApiRequest } from "../api/walkzeroApi";
import { log } from "console";

async function testApiWithToken() {
    try{
        const loginResponse = await axios.post("https://jsonplaceholder.typicode.com/posts",{
            username: "kminchelle",
            password: "0lelplR"
        },
      {
        headers: {
          "Content-Type": "application/json",
        }
    });
        const token = loginResponse.data.token
        console.log("Received Token: ", token);
        
        const url ="https://jsonplaceholder.typicode.com/users/2"

        const data = await getApiRequest(url,token)
        console.log("User Profile Response");
        console.log(data);
    }catch(error){
        console.error("API text failed: ",error);
    }
}
testApiWithToken()