import { useState } from "react"
 
function Tommer() {
    const [cm, setCm] = useState(null);
    const [inches, setInches] = useState("");
 
    const convert = () => {
    const result = Number(inches) * 2.54;
    setCm(result.toFixed(2)); // Denne delen som gjør at CM blir til Tommer.
  };
 
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Tommer til Cm</h2>
 
      <input
        type="number"
        value={inches}
        onChange={(e) => setInches(e.target.value)}
        placeholder="Skriv inn Tommer"
      />
 
      <button onClick={convert} style={{ marginLeft: "10px" }}>
        Konverter
      </button>
 
      {cm !== null && (
        <p>{inches} tommer = <strong>{cm} cm</strong></p>
      )}
    </div>
  );
}
 
export default Tommer