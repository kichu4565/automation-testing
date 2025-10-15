const axios = require('axios');

axios.post(
  'https://dummyjson.com/auth/login',
  {
    username: 'kminchelle',  // must be exactly this
    password: '0lelplR'       // must be exactly this
  },
  {
    headers: {
      'Content-Type': 'application/json', // required
      'Accept': 'application/json'        // optional but safer
    }
  }
)
.then((res: { data: any; }) => console.log(res.data))
.catch((err: { response: { data: any; }; }) => {
  if (err.response) {
    console.log(err.response.data);  // shows invalid credentials if failed
  } else {
    console.error(err);
  }
});
