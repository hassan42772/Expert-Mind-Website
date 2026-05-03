import { useState } from "react";
import styles from "./Services.module.css";
import IslamabadImg from "../../assets/Islamabad.webp";
import KarachiImg from "../../assets/karachi.webp";
import MultanImg from "../../assets/multan.webp";
import LahoreImg from "../../assets/lahore.webp";
const locations = {
  lahore: {
    name: "Lahore",
    x: 370,
    y: 140,
    imageUrl: LahoreImg
  },
  karachi: {
    name: "Karachi",
    x: 430,
    y: 120,
    imageUrl: KarachiImg
  },
  multan: {
    name: "Multan",
    x: 320,
    y: 190,
    imageUrl: MultanImg
  },
  Islamabad: {
    name: "Islamabad",
    x: 400,
    y: 190,
    imageUrl: IslamabadImg
  }
};

const cityAreas = {
  lahore: ["Gulberg", "Johar Town", "DHA", "Model Town", "Samanabad"],
  karachi: ["Clifton", "Gulshan", "Saddar", "Defence", "Korangi"],
  multan: ["Bosan Road", "Cantonment", "Shah Rukn-e-Alam"],
  Islamabad: ["F-6/1", "F-7/1", "G-10", "G-11", "H-8/4"],
  
};

function ServiceCity() {
  const [selected, setSelected] = useState("lahore");

  const current = locations[selected];

  return (
    <div className={styles.service}>

      {/* TITLE */}
      <h1>Our Service Areas</h1>
      <p>We provide tutoring services in major cities of Pakistan</p>

      {/* BUTTONS */}
      <div className={styles.buttons}>
        {Object.keys(locations).map((key) => (
          <button
            key={key}
            onClick={() => setSelected(key)}
            className={selected === key ? styles.activeBtn : ""}
          >
            {locations[key].name}
          </button>
        ))}
      </div>

      {/* MAP */}
      <div className={styles.mapBox}>
        <img src={current.imageUrl} alt="map" />

        <div
          className={styles.marker}
          style={{ left: current.x, top: current.y }}
        >
          📍
        </div>
      </div>

      {/* AREAS */}
      <div className={styles.areas}>
        <h2>Service Areas in {current.name}</h2>

        <div className={styles.list}>
          {cityAreas[selected].map((area, i) => (
            <span key={i}>{area}</span>
          ))}
        </div>
      </div>

    </div>
  );
}

export default ServiceCity;