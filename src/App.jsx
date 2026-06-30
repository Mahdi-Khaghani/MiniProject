import { useState } from "react";
import UserComponent from "./UserComponent";
import GuestComponent from "./GuestComponent";

function App() {
  const [isLogined, setIsLogined] = useState(false);
  return (
    <>
      <header class="main-header">
        <div className="btn-content">
          <button onClick={() => setIsLogined(!isLogined)} className="btn">
            {isLogined ? "Logout" : "Login"}
          </button>
        </div>
        <div class="spacer">
          <img src="/react.svg" alt="" />
        </div>
        <div class="gradient-line"></div>
      </header>
      <div className="parent">
        <div className="main-app">
          {isLogined ? <UserComponent /> : <GuestComponent />}
        </div>
      </div>
    </>
  );
}

export default App;
