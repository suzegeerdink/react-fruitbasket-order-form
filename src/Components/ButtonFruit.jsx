import React from 'react';

function ButtonFruit({onClick, label}) {
    return (
        <button type="button" onClick={onClick}>
            {label}
        </button>
    );
}

export default ButtonFruit;