import React, { Component } from 'react';

class Song extends Component {
    render() {
        
        const { titulo, artista, album, duracion } = this.props;

        return (
            <div className="song-card">
                <div className="song-info">
                    <h3>{titulo}</h3>
                    <p><strong>Artista:</strong> {artista}</p>
                    <p><strong>Álbum:</strong> {album}</p>
                    <p><strong>Duración:</strong> {duracion}</p>
                </div>
                <button className="btn-save">Guardar</button>
            </div>
        );
    }
}

export default Song;