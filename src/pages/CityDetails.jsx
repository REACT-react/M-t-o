import { useParams } from "react-router-dom";

function CityDetails() {
  const { name, latitude, longitude } = useParams();

  return (
    <section>
      <h1>Météo à {name}</h1>
      <p>Latitude : {latitude}</p>
      <p>Longitude : {longitude}</p>
    </section>
  );
}

export default CityDetails;