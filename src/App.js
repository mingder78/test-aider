import React, { useState } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (username) => {
    // 简单的登录逻辑
    if (username && username !== "") {
      setIsLoggedIn(true);
    } else {
      alert("请输入用户名！");
    }
  };

  return (
    <div className="App">
      {!isLoggedIn ? (
        <Login onLoginSuccess={handleLogin} />
      ) : (
        <Dashboard />
      )}
    </div>
  );
}

export default App;
