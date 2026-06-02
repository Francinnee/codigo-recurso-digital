import React, { useState } from 'react';

function Boton() {
    const [mensaje, setMensaje] = useState('Haz clic en el botón');

    function manejarClic() {
        setMensaje('¡Botón clickeado!');
    }

    return (
            <div>
                <p>{mensaje}</p>
                <button onClick={manejarClic}>Clic aquí</button>
            </div>
        );
}

export default Boton;