import { useState } from "react";
import styles from "./App.module.css";
import personagens from "./data";

const App = () => {
  const sorteiaNumero = () => {
    return Math.floor(Math.random() * 20);
  };
  const [randomNum, setRandomNum] = useState(sorteiaNumero());
  return (
    <section className={styles.section}>
      <nav>
        <h1>RANDOM CHAR</h1>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="50"
          height="50"
          viewBox="0 0 24 24"
          className={styles.reload}
          onClick={() => {
            setRandomNum(sorteiaNumero());
          }}
        >
          <path d="M13.5 2c-5.621 0-10.211 4.443-10.475 10h-3.025l5 6.625 5-6.625h-2.975c.257-3.351 3.06-6 6.475-6 3.584 0 6.5 2.916 6.5 6.5s-2.916 6.5-6.5 6.5c-1.863 0-3.542-.793-4.728-2.053l-2.427 3.216c1.877 1.754 4.389 2.837 7.155 2.837 5.79 0 10.5-4.71 10.5-10.5s-4.71-10.5-10.5-10.5z" />
        </svg>
      </nav>
      <div
        className={styles.container}
        style={{ backgroundColor: personagens[randomNum].main_color }}
      >
        <h1 className={styles.title}>{personagens[randomNum].nome}</h1>
        <div className={styles.display}>
          <div
            className={styles.circle}
            style={{ backgroundColor: personagens[randomNum].second_color }}
          ></div>
          <div className={styles.image}>
            <img
              src={personagens[randomNum].imagem}
              alt={personagens[randomNum].nome}
            />
          </div>
        </div>
        <div className={styles.descricao}>
          <h2>SOBRE</h2>
          <p className={styles.label}>{personagens[randomNum].descricao}</p>
        </div>
      </div>
    </section>
  );
};

export default App;
