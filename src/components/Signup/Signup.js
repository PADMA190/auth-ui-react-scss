import AuthLayout from "../AuthLayout/AuthLayout";
import "./Signup.scss";
import { FaGoogle, FaGithub, FaFacebook } from "react-icons/fa";

const Signup = () => {
  return (
    <AuthLayout topButtonText="SIGN IN" topButtonLink="/login">
      <h2 className="title">Sign up to Aruba Networks</h2>

      <form className="form">
        <div className="form-group">
          <label>FIRST NAME</label>
          <input type="text" placeholder="abc" />
        </div>

        <div className="form-group">
          <label>EMAIL ADDRESS</label>
          <input type="email" placeholder="abc@email.com" />
        </div>

        <div className="form-group">
          <label>PASSWORD</label>
          <input type="password" placeholder="••••••••" />
        </div>

        <label className="terms">
          <input type="checkbox" /> I agree to Terms & Conditions and Privacy
          Policy
        </label>

        <button type="submit" className="submit-btn">
          CREATE AN ACCOUNT
        </button>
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

export default Signup;
