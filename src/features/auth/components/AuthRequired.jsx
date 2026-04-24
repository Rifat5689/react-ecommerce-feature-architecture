const AuthRequired = ({ path, onLogin, isLoading }) => {
  return (
    <div>
      <h2>Authentication Required</h2>
      <p>You must login to view this page.</p>
      <p>Requested path: {path}</p>
      <button type="button" onClick={onLogin} disabled={isLoading}>
        {isLoading ? "Logging in..." : "Login"}
      </button>
    </div>
  );
};

export default AuthRequired;
