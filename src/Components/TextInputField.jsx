import React from 'react';

function InputField({ labelText, type, id, name, value, onChange }) {
    return (
        <label className="details" htmlFor={id}>
            {labelText}
            <input
                type={type}
                id={id}
                name={name}
                value={value}
                onChange={onChange}
            />
        </label>
    );
}

export default InputField;