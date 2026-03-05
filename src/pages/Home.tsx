import React from 'react';
import { Mail } from 'lucide-react';

function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <Mail size={48} />
      <h1>Home Screen</h1>
      <p>You are logged in!</p>
    </div>
  );
}

export default Home;