import { useNavigate } from "react-router-dom";

function Register(){
    const navigate = useNavigate()
    return(
    <div className="mobile-container">
        <h2>Create your PopX account</h2>
        <input placeholder="Full Name"/>
        <input placeholder="Phone number"/>
        <input placeholder="Email address"/>
        <input placeholder="Password"/>
        <input placeholder="Company name"/>
        <label>Are you an Agency?</label>

        <label className="radio-option">
            <input type="radio" name="agency" value="yes" />
            Yes
        </label>

        <label className="radio-option">
            <input type="radio" name="agency" value="no" />
            No
        </label>


        <button className="primary" onClick={()=>navigate("/account")}>
            Create Account
        </button>

    </div>

)}

export default Register