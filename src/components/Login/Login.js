import AuthLayout from "../AuthLayout/AuthLayout";
import "./Login.scss";
import { FaGoogle, FaGithub, FaFacebook } from "react-icons/fa";

const Login = () => {
  return (
    <AuthLayout topButtonText="SIGN UP" topButtonLink="/signup">
      <h2 className="title">Log In to Aruba Networks</h2>

      <form className="form">
        <div className="form-group">
          <label>EMAIL ADDRESS</label>
          <input type="email" placeholder="abc@email.com" />
        </div>

        <div className="form-group">
          <label>PASSWORD</label>
          <input type="password" placeholder="••••••••" />
        </div>

        <div className="form-row">
          <label className="remember">
            <input type="checkbox" /> Remember Me
          </label>

          <button type="button" className="forgot">
            Forgot Password?
          </button>
        </div>

        <button type="submit" className="submit-btn">PROCEED</button>
      </form>

      <div className="social-section">
        <p>OR USE</p>
    <div className="icons">
      <FaGoogle className="icon" />
      <FaGithub className="icon" />
      <FaFacebook className="icon" />
    </div>
      </div>
    </AuthLayout>
  );
};

export default Login;
