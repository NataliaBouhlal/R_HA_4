import styles from "./CitySelector.module.css";

function CitySelector({ cities, onSelect }) {


    return (
        <div className={styles.wrapper}>
            <h2 className={styles.title}>Выберите город:</h2>
            <select className={styles.select} onChange={(e) => onSelect(e.target.value)}>
                <option value="">-- выберите --</option>
                {cities.map((city) => (
                    <option key={city.name} value={city.name}>
                        {city.name}
                    </option>
                ))}
            </select>
        </div>
    );


}




export default CitySelector;