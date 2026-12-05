import { useState } from "react";
import "./App.css";


const voitures = [
  { id: 1, nom: "Fiat Palio", prix: 38000, km: 180000, carburant: "Essence", img:"/palio.jpg" , annee: 2005, ville: "Casablanca", desc: "Moteur 1.2, n9iya, jwant aluminium, centralisé." },
  { id: 2, nom: "Peugeot 205", prix: 22000, km: 240000, carburant: "Essence", img: "/Peugeot205.jpg", annee: 1995, ville: "Rabat", desc: "Moteur n9i, piece mojoud w rkhas, 9tisadiya." },
  { id: 3, nom: "Peugeot 206", prix: 45000, km: 200000, carburant: "Diesel", img: "/206.jpg", annee: 2004, ville: "Tanger", desc: "Diesel 1.4 HDI, clim khdama, sbagha jdida." },
  { id: 4, nom: "Dacia Logan", prix: 65000, km: 150000, carburant: "Diesel", img: "/DaciaLogan2008.jpg", annee: 2010, ville: "Fes", desc: "1.5 dCi, 7ala jayida, moulaha l oula." },
];

function App() {
  const [filtre, setFiltre] = useState("Tous");
  const [selected, setSelected] = useState(null);

  const voituresFiltrees = voitures.filter((v) => {
    if (filtre === "Tous") return true;
    return v.carburant === filtre;
  });

  return (
    <div className="container">
      <h1>🚗 AutoMarket Maroc</h1>
      <p>Bi3 w chri tomobiltek b taman mzyan</p>

      <div className="filters">
        <button onClick={() => setFiltre("Tous")}>Tous</button>
        <button onClick={() => setFiltre("Essence")}>Essence</button>
        <button onClick={() => setFiltre("Diesel")}>Diesel</button>
      </div>

      <div className="grid">
        {voituresFiltrees.map((v) => (
          <div key={v.id} className="card">
            <img src={v.img} className="car-img" />
            <h3>{v.nom}</h3>
            <p>{v.prix} DH - {v.km} km</p>
            <span>{v.carburant}</span>
            <button onClick={() => setSelected(v)}>Voir Détails</button>
          </div>
        ))}
      </div>

      {/* Fenêtre Détails */}
      {selected && (
       <div><div>
<img src={selected.img} className="car-img" />
<h2>{selected.nom}</h2>            <p><b>Prix:</b> {selected.prix} DH</p>
            <p><b>Année:</b> {selected.annee}</p>
            <p><b>Km:</b> {selected.km} km</p>
            <p><b>Ville:</b> {selected.ville}</p>
            <p><b>Description:</b> {selected.desc}</p>
            <button onClick={() => setSelected(null)}>Fermer ❌</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;