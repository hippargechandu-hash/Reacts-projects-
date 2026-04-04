import React, { useState } from 'react';
import "./Cash.css";

function CassWithdraw() {
  const [balance, setBalance] = useState(1000);
  const [withdraw, setWithdraw] = useState("");
  const [deposit, setDeposit] = useState("");

  const handleWithdraw = () => {
    const amount = Number(withdraw);
    if (amount > balance) {
      alert("Insufficient balance!");
    } else if (amount > 0) {
      setBalance(prev => prev - amount);
      setWithdraw("");
    }
  };

  const handleDeposit = () => {
    const amount = Number(deposit);
    if (amount > 0) {
      setBalance(prev => prev + amount);
      setDeposit("");
    }
  };

  return (
    <div className="page-wrapper">
      <div className="cash-card">
        <h2 className="main-title">ATM Dashboard</h2>
        
        {/* Balance Display Block */}
        <div className="balance-block">
          <span>Current Balance</span>
          <h1 className="amount">₹{balance}</h1>
        </div>

        {/* Withdraw Section */}
        <div className="section">
          <p className="section-title">Withdraw Cash</p>
          <div className="input-group">
            <input
              type="text"
              placeholder="Amount to withdraw"
              value={withdraw}
              readOnly
            />
            <button className="submit-btn withdraw-btn" onClick={handleWithdraw}>
              Confirm
            </button>
          </div>
          <div className="button-grid">
            {[50, 100, 200, 500].map(val => (
              <button key={val} onClick={() => setWithdraw(val)}>{val}</button>
            ))}
          </div>
        </div>

        {/* Deposit Section */}
        <div className="section">
          <p className="section-title">Deposit Cash</p>
          <div className="input-group">
            <input
              type="text"
              placeholder="Amount to deposit"
              value={deposit}
              readOnly
            />
            <button className="submit-btn deposit-btn" onClick={handleDeposit}>
              Confirm
            </button>
          </div>
          <div className="button-grid">
            {[50, 100, 200, 500].map(val => (
              <button key={val} onClick={() => setDeposit(val)}>{val}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CassWithdraw;