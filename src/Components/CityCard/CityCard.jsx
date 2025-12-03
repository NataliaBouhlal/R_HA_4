import style from './CityCard.module.css'

function CityCard({ city }) {

    if (!city) return null;


    return (
        // <div className={style.card}>

        // </div>
        <>
            <h2 className={style.title}>{city.name}</h2>
            <img src={city.imageUrl} alt={city.name} className={style.image} />
            <p className={style.description}>{city.description}</p>

            <div className={style.fact}>
                <ul className={style.list}>
                {city.facts.map((fact, index) => (
                    <li key={index}>{fact}</li>
                ))}
            </ul>
            </div>
        </>

    );


}
export default CityCard;