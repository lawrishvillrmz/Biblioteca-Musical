import React, { useState } from 'react';
import SearchResults from '../SearchResults/searchresult';
import Song from '../Song/song';
import './MusicLibraryMain.css';

const listaMusica = [
  { 
    id: 1, 
    titulo: "West Coast", 
    artista: "Lana Del Rey", 
    album: "Ultraviolence", 
    duracion: "4:16" 
  },
  { 
    id: 2, 
    titulo: "Video Games", 
    artista: "Lana Del Rey", 
    album: "Born To Die", 
    duracion: "4:42" 
  },
  { 
    id: 3, 
    titulo: "Blue Jeans", 
    artista: "Lana Del Rey", 
    album: "Born To Die", 
    duracion: "3:30" 
  },
  { 
    id: 4, 
    titulo: "Cinnamon Girl", 
    artista: "Lana Del Rey", 
    album: "Norman Fucking Rockwell!", 
    duracion: "5:00" 
  }
];

function MusicLibraryMain() {
  const [resultados] = useState(listaMusica);
  const [biblioteca, setBiblioteca] = useState([]);

  const agregarALibrary = (cancion) => {
    if (!biblioteca.find(item => item.id === cancion.id)) {
      setBiblioteca([...biblioteca, cancion]);
    }
  };

  return (
    <section className="main-content">
      <SearchResults 
        canciones={resultados} 
        agregarALibrary={agregarALibrary} 
      />
      <hr />
      <article className="library-container">
        <h2>Mis Favoritos</h2>
        {biblioteca.length === 0 ? (
          <p>Aún no has agregado canciones.</p>
        ) : (
          biblioteca.map((cancion) => (
            <Song 
              key={cancion.id} 
              cancion={cancion} 
              isLibrary={true} 
            />
          ))
        )}
      </article>
    </section>
  );
}

export default MusicLibraryMain;