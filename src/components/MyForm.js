import { useState } from "react";

function MyForm() {

    // const [name, setName] = useState("");
    // const [age, setAge] = useState("");
    // const [email, setEmail] = useState("");

    // console.log('current name:', name);

    const [inputs, setInputs] = useState({ phone: "+91", email: "example@gmail.com", country: "India", about: "I am a student" });

    function handleSubmit(e) {
        e.preventDefault();
        console.log('Form submitted');
        console.log('current name:', inputs);
    };

    function handleChange(e) {
        const name = e.target.name;
        const value = e.target.value;
        setInputs((previousState) => {
            return { ...previousState, [name]: value };
        });
    };

    return (

        // <form onSubmit={handleSubmit}>
        //     <label> Enter your name: <input type="text" onChange={(e) => { setName(e.target.value) }} /> </label>
        //     <br/>
        //     <label> Enter your age: <input type="text" onChange={(e) => { setAge(e.target.value) }} /> </label>
        //     <br/>
        //     <label> Enter your email: <input type="text" onChange={(e) => { setEmail(e.target.value) }} /> </label>
        //     <br/>
        //     <input type="Submit" value="Submit Form" />
        // </form>

        // <form onSubmit={handleSubmit}>
        //     <label> Enter your name: <input type="text" onChange={(e) => { setInputs((previousState) => { return { ...previousState, name: e.target.value } }) }} /> </label>
        //     <br />
        //     <br />
        //     <label> Enter your age: <input type="text" onChange={(e) => { setInputs((previousState) => { return { ...previousState, age: e.target.value } }) }} /> </label>
        //     <br />
        //     <br />
        //     <label> Enter your email: <input type="text" onChange={(e) => { setInputs((previousState) => { return { ...previousState, email: e.target.value } }) }} /> </label>
        //     <br />
        //     <br /> 
        //     <input type="Submit" value="Submit Form" />
        // </form>

        <form onSubmit={handleSubmit}>
            <label> Enter your name: <input name="name" type="text" onChange={handleChange} /> </label>
            <br />
            <br />
            <label> Enter your age: <input name="age" type="text" onChange={handleChange} /> </label>
            <br />
            <br />
            <label> Enter your email: <input name="email" type="text" value={inputs.email} onChange={handleChange} /> </label>
            <br />
            <br />
            <label> Enter your mobile number: <input name="phone" type="text" value={inputs.phone} onChange={handleChange} /> </label>
            <br />
            <br />
            <label> Enter your country:
                <select name="country" value={inputs.country} onChange={handleChange} >
                    <option value=""></option>
                    <option value="Australia">Australia</option>
                    <option value="India">India</option>
                    <option value="United States">United States</option>
                </select>
            </label>
            <br />
            <br />
            <label> Enter about you: <textarea value={inputs.about} onChange={handleChange} /> </label>
            <br />
            <br />
            <input type="Submit" value="Submit Form" />
        </form>

    );
};

export default MyForm;