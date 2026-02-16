import React, { Component } from 'react';
import Header from './components/header';
import Song from './components/song';
import './app.css';

class App extends Component {

    componentDidMount() {
        console.log("La app se ha cargado correctamente.");
    }

    render() {
        return (
            <div className="App">
                <Header />
                <div className="container">
                    <h2>Lista de Canciones</h2>
                    
                    <Song 
                        titulo = "West Coast" 
                        artista = "Lana Del Rey" 
                        album = "Ultraviolence (Deluxe)" 
                        duracion = "4:16"
                    />
                    <Song 
                        titulo = "Video Games" 
                        artista = "Lana Del Rey" 
                        album = "Born To Die - The Paradise Edition" 
                        duracion = "4:42"
                    />
                    <Song 
                        titulo="Sad Girl" 
                        artista="Lana Del Rey" 
                        album="Ultraviolence (Deluxe)" 
                        duracion = "5:18"
                    />
                     <Song 
                        titulo="Thunder" 
                        artista="Lana Del Rey" 
                        album="Blue Banisters" 
                        duracion = "4:19"
                    />

                </div>
            </div>
        );
    }
}

export default App;