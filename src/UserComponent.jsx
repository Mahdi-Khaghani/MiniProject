import { useEffect, useState } from "react";
import "./UserComponent.css";

const UserComponent = () => {
  const [age, setAge] = useState(20);
  useEffect(() => {
    //Mount
    console.log("Send a request to the server");
    return () => {
      //Unmount
      console.log("Hoping to meet you...");
    };
  }, []);
  useEffect(() => {
    console.log(age);
    if (age === 30) {
      console.log("Age is 30");
    }
  }, [age]);
  return (
    <div className="user-container">
      <h1 className="user-title">UserComponent</h1>
      <div class="separator-container">
        <div class="mini-separator"></div>
      </div>
      <button onClick={() => setAge((prev) => prev + 1)} className="change-btn">
        Change Age
      </button>
      <div class="card-container">
        <ul class="info-list-minimal">
          <li class="info-item-minimal">
            <span>:Name</span>
            <span>Mahdi</span>
          </li>
          <li class="info-item-minimal">
            <span>:Family</span>
            <span>Khaghani</span>
          </li>
          <li class="info-item-minimal">
            <span>:Age</span>
            <span>{age}</span>
          </li>
        </ul>
      </div>
    </div>
  );
};
export default UserComponent;
