import "./AuthLayout.scss";

/**
 * AuthLayout
 * -----------
 * Common wrapper for Login + Signup pages
 * Handles:
 * - Gradient Header
 * - Top Right Button
 * - Center Card Layout
 */

const AuthLayout = ({ children, topButtonText, topButtonLink }) => {
  return (
    <div className="auth-layout">
      {/* Header */}
      <div className="header">
        <button onClick={() => (window.location.href = topButtonLink)}>
          {topButtonText}
        </button>
      </div>

      {/* Main Card */}
      <div className="content">
        <div className="auth-card">{children}</div>
      </div>
    </div>
  );
};

export default AuthLayout;
