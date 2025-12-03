import { useState } from 'react'
import CitySelector from './Components/CitySelector/CitySelector.jsx';
import CityCard from "./Components/CityCard/CityCard.jsx";
import './App.css'

function App() {

  const [selectedCity, setSelectedCity] = useState(null);

  const citiesData = [
    {
      name: "Токио",
      description: "Столица Японии, известная своими неоновыми огнями, многолюдностью и современной архитектурой.",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/48/Tokyo_Station_Marunouchi_Building_illuminated_at_night%2C_angled_%282014-07-25_by_Awoi_Sinomiya_%40Pixabay_1373466%29.jpg",
      facts: [
        "Токио - самый населенный мегаполис в мире.",
        "Здесь расположена самая высокая башня в Японии - Токийская башня.",
        "В Токио проходят множество культурных событий и фестивалей."
      ]
    },
    {
      name: "Киото",
      description: "Город на острове Хонсю, известный своими многочисленными классическими буддийскими храмами, а также садами, императорскими дворцами, синтоистскими святилищами и традиционными деревянными домами.",
      imageUrl: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a3lvdG98ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000",
      facts: [
        "В Киото насчитывается более 1600 буддийских храмов.",
        "Этот город был столицей Японии более тысячи лет."
      ]
    },
    {
      name: "Осака",
      description: "Город в центральной части острова Хонсю, известен своими современными достопримечательностями и активной ночной жизнью.",
      imageUrl: "https://img.goodfon.com/original/2743x1822/4/74/umeda-sky-tower-iaponiia-osaka-osaka-noch-nochnoi-gorod-skyl.jpg",
      facts: [
        "Осака известна своим замком, который играл ключевую роль в объединении Японии в XVI веке.",
        "Город является кулинарной столицей Японии."
      ]
    },
    {
      name: "Хоккайдо",
      description: "Самый северный остров Японии, известный своей природой, снежными фестивалями и уникальной культурой.",
      imageUrl: "https://plus.unsplash.com/premium_photo-1661963745503-8b3a86b8c2b1?fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aG9ra2FpZG8lMjBqYXBhbnxlbnwwfHwwfHx8MA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
      facts: [
        "Хоккайдо предлагает отличные условия для зимних видов спорта, особенно для лыжного спорта и сноубординга.",
        "Летом остров привлекает туристов своими цветущими лавандовыми полями."
      ]
    },
    {
      name: "Нагоя",
      description: "Город в центре Хонсю, известен своим отраслевым влиянием и историческими достопримечательностями.",
      imageUrl: "https://images.unsplash.com/photo-1582167654023-21e3dc0204d1?fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bmFnb3lhfGVufDB8fDB8fHww&ixlib=rb-4.1.0&q=60&w=3000",
      facts: [
        "Нагоя - один из важнейших промышленных городов Японии, центр автомобилестроения.",
        "Здесь находится известный Нагойский замок с позолоченными делфинами на крыше."
      ]
    }
  ];

  const handleSelect = (cityName) => {
    const city = citiesData.find(c => c.name === cityName);
    setSelectedCity(city || null);
  };


  return (
  <div className="wrapper">
      <div className="content">
       <CitySelector cities={citiesData} onSelect={handleSelect} />
      <CityCard city={selectedCity} />
    </div>
  </div>
  );

}

export default App
