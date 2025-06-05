import logo from "./logo.svg";
import "./App.css";
import React, { useState } from "react";

function App() {
  const [weight, setWeight] = useState(0);
  const [height, setHeight] = useState(0);
  const [bmi, setBmi] = useState("");
  const [message, setMessage] = useState("");

  const CalBmi = (e) => {
    e.preventDefault();
    if (weight === 0 || height === 0) {
      alert("Please enter valid weight and height");
    } else {
      let bmi = (weight / (height * height)) * 703;
      setBmi ( bmi.toFixed(1));
    }

    if (bmi < 20) {
      setMessage("you are under weight");
    } else if (bmi >= 25) {
      setMessage("you are healthy weight");
    } else if (bmi === 30) {
      setMessage("you are over weight");
    }
  };

  let reload=()=>{
    window.location.reload();
  }


  return (
    <div className="app">
      <div className="container">
        <h2>BMI Calculator</h2>

        <form onSubmit={CalBmi}>
          <div>
            <label>weight (lbs)</label>
            <input
              type="text"
              placeholder="Enter weight value"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>

          <div>
            <label>height (in)</label>
            <input type="text" placeholder="Enter height value" value={height} onChange={(e)=> setHeight(e.target.value)} />
          </div>

          <div>
            <button className="btn" type="submit">
              Submit
            </button>
            <button className="btn btn-outline" type="submit" onClick={reload}>
              Reload
            </button>
          </div>

          <div className="center">
            <h3>your Bmi is:{bmi}</h3>
            <p>{message}</p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
