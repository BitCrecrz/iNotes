import React, {useState} from "react";
import { useHistory } from 'react-router-dom';
require('dotenv').config()

const Login = () => {

const [credentials, setCredentials] = useState({email:"", password:""})
  let history = useHistory();
    const onSubmit = async (e)=>{
        e.preventDefault();
        // Api Call
        const response = await fetch(`${process.env.REACT_APP_backend}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"          
        },
        body: JSON.stringify({ email:credentials.email, password:credentials.password }),
      });
      const json = await response.json();

      if(json.success){
        //   save the auth token and redirect
        localStorage.setItem('token', json.authtoken);
        if(localStorage.getItem('token')){

          history.push('/')
        }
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
        <div className="mb-3" >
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
            Password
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
};

export default Login;
