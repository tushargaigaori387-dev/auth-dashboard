import React from "react";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Dashboard</h2>

      {user && (
        <>
          <p>First Name: {user.firstName}</p>
          <p>Middle Name: {user.middleName}</p>
          <p>Last Name: {user.lastName}</p>
          <p>Email: {user.email}</p>
        </>
      )}
    </div>
  );
}

export default Dashboard;
