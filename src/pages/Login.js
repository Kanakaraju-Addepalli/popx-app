import { useNavigate } from "react-router-dom";

function Login(){

const navigate = useNavigate()
return(
    <div className="mobile-container">

        <h2>Signin to your PopX account</h2>
        <p>Lorem ipsum dolor sit amet</p>

        <label>Email Address</label>
        <input type="email" placeholder="Enter email address"/>

        <label>Password</label>
        <input type="password" placeholder="Enter password"/>

        <button className="primary" onClick={()=>navigate("/account")}>
            Login
        </button>

    </div>

)}

export default Login