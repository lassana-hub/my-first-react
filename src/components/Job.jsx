const Job = ({className, title, contractType, country, city})=>{
    return (
        <div className={className} >
            <h2>{title}</h2>
            <div>
                <span>{contractType}</span>
                <span> {country}</span>
                <span>{city}</span>
             </div>
        </div>
    )
}

export default Job;