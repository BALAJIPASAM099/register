function Dashboard({ setIsLoggedIn }) {
  // Get the user object from localStorage
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h2>Dashboard</h2>

      {user ? (
        <div style={{ border: "1px solid #ccc", padding: "20px", borderRadius: "10px" }}>
          <p><strong>First Name:</strong> {user.firstName}</p>
          <p><strong>Last Name:</strong> {user.lastName}</p>
          <p><strong>Date of Birth:</strong> {user.dob}</p>
          <p><strong>Gender:</strong> {user.gender}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Password:</strong> {user.password}</p>
        </div>
      ) : (
        <p>No user details found.</p>
      )}

      <button 
        onClick={() => setIsLoggedIn(false)} 
        style={{ marginTop: "20px", padding: "10px 20px", cursor: "pointer" }}
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;

