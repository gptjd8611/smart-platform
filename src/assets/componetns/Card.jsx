
const Card = ({ title, children, flex = 1 }) =>{
    return (
        <div className="card" style={{ flex }}>
            <h3 className="card-tit">{title}</h3>
            {children}
        </div>
    );
};
export default Card;