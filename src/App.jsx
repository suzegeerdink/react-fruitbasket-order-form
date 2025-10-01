import './App.css'
import React from "react";
import ButtonFruit from "./Components/ButtonFruit.jsx";
import InputField from "./Components/TextInputField.jsx";
import RadioButton  from "./Components/RadioButtons.jsx";

function App() {
    const [strawberry, setStrawberry] = React.useState(0);
    const [banana, setBanana] = React.useState(0);
    const [apple, setApple] = React.useState(0);
    const [kiwi, setKiwi] = React.useState(0);

    const [firstName, setFirstName] = React.useState('');
    const [lastName, setLastName] = React.useState('');
    const [age, setAge] = React.useState('');
    const [postcode, setPostcode] = React.useState('');
    const [selectedDelivery, setSelectedDelivery] = React.useState('iedere week');
    const [day, setDay] = React.useState('day');
    const [comments, setComments] = React.useState('');
    const [TermsAndConditions, setTermsAndConditions] = React.useState(false);

    function onSubmit(e) {
        e.preventDefault();
        console.log(strawberry + " Aardbeien", banana + " Bananen", apple + " Appels", kiwi + " Kiwis",
            firstName, lastName, age, postcode, selectedDelivery, day, comments, TermsAndConditions);
    }

    return (
        <>
            <div className="page">
                <h1>Fruitmand bezorgservice</h1>
                <form className="form" onSubmit={onSubmit}>
                    <section className="fruit">
                        <h3>Aardbeien</h3>
                        <div className="buttons">
                            <ButtonFruit label="-" onClick={() => setStrawberry(strawberry > 0 ? strawberry - 1 : 0)}/>
                            <p>{strawberry}</p>
                            <ButtonFruit label="+" onClick={() => setStrawberry(strawberry + 1)}/>
                        </div>
                    </section>
                    <section className="fruit">
                        <h3>Bananen</h3>
                        <div className="buttons">
                            <ButtonFruit label="-" onClick={() => setBanana(banana > 0 ? banana - 1 : 0)}/>
                            <p>{banana}</p>
                            <ButtonFruit label="+" onClick={() => setBanana(banana + 1)}/>
                        </div>
                    </section>
                    <section className="fruit">
                        <h3>Apples</h3>
                        <div className="buttons">
                            <ButtonFruit label="-" onClick={() => setApple(apple > 0 ? apple - 1 : 0)}/>
                            <p>{apple}</p>
                            <ButtonFruit label="+" onClick={() => setApple(apple + 1)}/>
                        </div>
                    </section>
                    <section className="fruit">
                        <h3>Kiwis</h3>
                        <div className="buttons">
                            <ButtonFruit label="-" onClick={() => setKiwi(kiwi > 0 ? kiwi - 1 : 0)}/>
                            <p>{kiwi}</p>
                            <ButtonFruit label="+" onClick={() => setKiwi(kiwi + 1)}/>
                        </div>
                    </section>
                    <section className="reset-button">
                        <button type="button" onClick={() => {
                            setKiwi(0);
                            setApple(0);
                            setBanana(0);
                            setStrawberry(0);
                        }}>Reset
                        </button>
                    </section>

                    <InputField labelText="Voornaam" type="text" id="firstname" name="firstname" value={firstName} onChange={(e) => setFirstName(e.target.value)}/>
                    <InputField labelText="Achternaam" type="text" id="lastname" name="lastname" value={lastName} onChange={(e) => setLastName(e.target.value)}/>
                    <InputField labelText="Leeftijd" type="number" id="age" name="age" value={age} onChange={(e) => setAge(e.target.value)}/>
                    <InputField labelText="Postcode" type="text" id="postcode" name="postcode" value={postcode} onChange={(e) => setPostcode(e.target.value)}/>
                    <label className="details" htmlFor="bezorg-options">
                        Bezorgfrequentie:
                        <select
                            name="bezorg-options"
                            id="bezorg-options"
                            value={selectedDelivery}
                            onChange={(e) => setSelectedDelivery(e.target.value)}>
                            <option value="iedere week">Iedere week</option>
                            <option value="om de week">Om de week</option>
                            <option value="iedere maand">Iedere maand</option>
                        </select>
                    </label>
                    <div>
                        <RadioButton id="day" value="day" selectedDay={day} labelText="Overdag" onChange={(e) => setDay(e.target.value)}/>
                        <RadioButton id="night" value="night" selectedDay={day} labelText="'s Avonds" onChange={(e) => setDay(e.target.value)}/>
                    </div>
                    <label className="opmerkingen" htmlFor="comments">
                        Opmerkingen:
                        <textarea
                            id="comments"
                            name="comments"
                            rows="4"
                            value={comments}
                            onChange={(e) => setComments(e.target.value)}>
                    </textarea>
                    </label>
                    <label className="voorwaarden" htmlFor="voorwaarden">
                        <input
                            type="checkbox"
                            id="voorwaarden"
                            name="voorwaarden"
                            checked={TermsAndConditions}
                            onChange={() => setTermsAndConditions(!TermsAndConditions)}
                        />
                        Ik ga akkoord met de voorwaarden
                    </label>
                    <button className="button" type="submit">
                        Verzend
                    </button>
                </form>
            </div>
        </>
    )
}

export default App
