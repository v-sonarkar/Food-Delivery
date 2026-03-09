import React from "react";
import "./LoginPopup.css";
import { assets } from "../../assets/assets.js";
import { useContext } from "react";
import { StoreContext } from "../../Context/StoreContext.jsx";
import axios from "axios";
import { toast } from "react-toastify";

const LoginPopup = ({ setShowlogin }) => {
  const { url, token, setToken } = useContext(StoreContext);
  const [crrState, setCrrState] = React.useState("Sign Up");
  const [data, setData] = React.useState({
    name: "",
    email: "",
    password: "",
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData((data) => ({ ...data, [name]: value }));
  };

  const onlogin = async (event) => {
    event.preventDefault();
    let newUrl = url;
    if (crrState === "Login") {
      newUrl = `${url}/api/users/login`;
    } else {
      newUrl = `${url}/api/users/register`;
    }
    try {
      const response = await axios.post(newUrl, data);
      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem("token", response.data.token);
        toast.success(response.data.message);
        setShowlogin(false);
      } else {
        toast.error(response.data.message || "Request failed");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Network error");
    }
  };

  return (
    <div className="login-popup">
      <form onSubmit={onlogin} className="login-popup-container">
        <div className="login-popup-title">
          <h2>{crrState}</h2>{" "}
          <img
            onClick={() => setShowlogin(false)}
            src={assets.cross_icon}
            alt=""
          />
        </div>
        <div className="login-popup-inputs">
          {crrState === "Sign Up" ? (
            <input
              name="name"
              onChange={onChangeHandler}
              value={data.name}
              type="text"
              placeholder="Your name"
              required
            />
          ) : (
            <></>
          )}
          <input
            name="email"
            onChange={onChangeHandler}
            value={data.email}
            type="email"
            placeholder="Your email"
          />
          <input
            name="password"
            onChange={onChangeHandler}
            value={data.password}
            type="password"
            placeholder="Password"
            required
          />
        </div>
        <button>{crrState === "Login" ? "Login" : "Create account"}</button>
        <div className="login-popup-condition">
          <input type="checkbox" name="" id="" required />
          <p>By continuing, i agree to the terms of use & privacy policy.</p>
        </div>
        {crrState === "Login" ? (
          <p>
            Create a new account?{" "}
            <span onClick={() => setCrrState("Sign Up")}>Click here</span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span onClick={() => setCrrState("Login")}>Login here</span>
          </p>
        )}
      </form>
    </div>
  );
};

export default LoginPopup;
