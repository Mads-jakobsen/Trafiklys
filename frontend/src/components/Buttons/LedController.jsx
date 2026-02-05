import React, { useState } from "react";
import styles from "./LedController.module.css";

const ESP32_IP = "192.168.6.156";

export default function LedController() {
  const [status, setStatus] = useState("");

  // Funktion til at tænde én LED og slukke de andre


  const turnOn = async (led) => {
    try {
      // Først sluk alle
      await fetch(`http://${ESP32_IP}/api/led/all/off`);

      // Tænd den valgte LED
      const response = await fetch(`http://${ESP32_IP}/api/led/${led}/on`);
      const text = await response.text();
      setStatus(text);
    } catch (err) {
      console.error(err);
      setStatus("Fejl: Kan ikke kontakte ESP32");
    }
  };

  // Sluk alle
  const turnOffAll = async () => {
    try {
      const response = await fetch(`http://${ESP32_IP}/api/led/all/off`);
      const text = await response.text();
      setStatus(text);
    } catch (err) {
      console.error(err);
      setStatus("Fejl: Kan ikke kontakte ESP32");
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>ESP32 LED lamper</h1>
      
      
       <button
        className={`${styles.button} ${styles.red}`}
        onClick={() => turnOn("yellow")}
      >
        Tænd Rød
      </button>
      
      
      <button
        className={`${styles.button} ${styles.green}`}
        onClick={() => turnOn("green")}
      >
        Tænd Grøn
      </button>


      <button
        className={`${styles.button} ${styles.yellow}`}
        onClick={() => turnOn("red")}
      >
        Tænd Gul
      </button>

      <button
        className={`${styles.button} ${styles.off}`}
        onClick={turnOffAll}
      >
        Sluk alle
      </button>

      {status && <div className={styles.status}>{status}</div>}
    </div>
  );
}
