import React, { useEffect, useState } from "react";

const CatFact = () => {
  const [fact, setFact] = useState("");

  const getCatFact = async () => {
    const response = await fetch("https://catfact.ninja/fact");
    const data = await response.json();
    setFact(data.fact);
  };

  useEffect(() => {
    getCatFact();
  }, []);

  return (
    <div style={styles.card}>
      <h2>🐱 Random Cat Fact</h2>

      <p style={styles.text}>{fact}</p>

      <button style={styles.button} onClick={getCatFact}>
        Get New Fact
      </button>
    </div>
  );
};

const styles = {
  card: {
    width: "420px",
    margin: "50px auto",
    padding: "25px",
    textAlign: "center",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  },
  text: {
    margin: "20px 0",
    fontSize: "16px",
    lineHeight: "1.5"
  },
  button: {
    padding: "10px 18px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#3b82f6",
    color: "#fff",
    cursor: "pointer"
  }
};

export default CatFact;
