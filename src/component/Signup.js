import React, {useState} from "react";
import { useHistory } from "react-router-dom";

const Signup = () => {
    const [credentials, setCredentials] = useState({name:"", email:"", password:""})
    let history = useHistory();
    const onSubmit = async (e)=>{
        e.preventDefault();
        // Api Call
        const response = await fetch(`${process.env.REACT_APP_backend}/api/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"          
        },
        body: JSON.stringify({name:credentials.name, email:credentials.email, password:credentials.password }),
      });
      const json = await response.json();
      console.log(json);

      if(json.success){
        //   save the auth token and redirect
        localStorage.setItem('token', json.authtoken);
        history.push("/");
    }
          else{
              alert("invalid creditials")
          }
      }
      const onChange =(e)=>{
        setCredentials({...credentials, [e.target.name]: e.target.value })
    }
    

  return (
    <div className="container">
      <form onSubmit={onSubmit}>
      <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Name
          </label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            value={credentials.name}
            onChange={onChange}
          />
          </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email address
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            name="email"
            value={credentials.email}
            onChange={onChange}
            aria-describedby="emailHelp"
          />
          <div id="emailHelp" className="form-text">
            We'll never share your email with anyone else.
          </div>
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            password
          </label>
          <input
            type="password"
            className="form-control"
            id="password"
            name="password"
            onChange={onChange}
            value={credentials.password}
          />
        </div>
        <button type="submit" className="btn btn-outline-success" >
          Submit
        </button>
      </form>
    </div>
  );
}

export default Signup;
