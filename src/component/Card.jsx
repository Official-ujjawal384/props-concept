import "./card.css";


const Card =(props)=>{
   
    return (
        <>
       <div className="card">
        <div className="parent">
            <div className="img">
                <img src={props.logo} alt="logo" />
            </div>
            <div className="save">
                <button className="savebtn">save<i class="fa-regular fa-bookmark"></i></button>
            </div>

        </div>
        <div className="child">
            <div className="compny">
                <h1>{props.company}<span className="span"> {props.post}</span></h1>
                <h1>{props.role}</h1>
                <span>
                    <button className="role">{props.time}</button>
                    <button className="role">{props.postion}</button>
                </span>
            </div>
        </div>
        <div className="secondchild">
        <div className="pay">
            <h2>{props.pay}</h2>
            <p>{props.loctaion}</p>
        </div>
        <div className="pay">
            <button className="apply">Apply now</button>
        </div>
           
          
        </div>
       </div>
        </>
    )
}
export default Card;