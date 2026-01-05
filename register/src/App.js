import { useState } from "react";
import Register from "./components/register";
import Login from "./components/login";
import Dashboard from "./components/dashboard";


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState("register"); // <-- add this line

  return (
    <div>
      {!isLoggedIn && (
        <div>
          {/* Tabs */}
          <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
            <button 
              onClick={() => setActiveTab("register")} 
              style={{
                padding: "10px 20px",
                marginRight: "10px",
                backgroundColor: activeTab === "register" ? "#4CAF50" : "#ccc",
                color: activeTab === "register" ? "white" : "black",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Register
            </button>
            <button 
              onClick={() => setActiveTab("login")} 
              style={{
                padding: "10px 20px",
                backgroundColor: activeTab === "login" ? "#4CAF50" : "#ccc",
                color: activeTab === "login" ? "white" : "black",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Login
            </button>
          </div>

          {/* Forms */}
          {activeTab === "register" && <Register setActiveTab={setActiveTab} />}
          {activeTab === "login" && <Login setIsLoggedIn={setIsLoggedIn} />}
        </div>
      )}

      {isLoggedIn && <Dashboard setIsLoggedIn={setIsLoggedIn} />}
    </div>
  );
}

export default App;


