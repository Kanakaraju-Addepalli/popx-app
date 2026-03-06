function Account(){
    return(
    <div className="mobile-container">
        <h3>Account Settings</h3>
        <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
            <img
            src="https://randomuser.me/api/portraits/women/44.jpg" alt="profile"width="60"/>
            <div>
                <h4>Marry Doe</h4>
                <p>marry@gmail.com</p>
            </div>
        </div>
        <p style={{marginTop:"20px"}}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonumy eirmod tempor.
        </p>
    </div>

    )

}
export default Account