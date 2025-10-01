import React from 'react';

function RadioButton({ id, value, selectedDay, labelText, onChange }) {
    return (
        <div>
            <input
                type="radio"
                name="day"
                id={id}
                value={value}
                checked={selectedDay === value}
                onChange={onChange}
            />
            <label htmlFor={id}>{labelText}</label>
        </div>
    );
}

export default RadioButton;