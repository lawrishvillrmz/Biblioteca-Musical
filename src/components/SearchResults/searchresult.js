import Song from '../Song/song';
import './searchResult.css';

const SearchResults = ({ canciones, agregarALibrary }) => {
  return (
    <section className="resultadosBusqueda">
      <h2>Resultados de Búsqueda</h2>
      
        {canciones.map((cancion) => (
          <Song 
            key={cancion.id} 
            cancion={cancion} 
            onAdd={agregarALibrary} 
          />
        ))}
    </section>
  );
};

export default SearchResults;