import React from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [showLinks, setShowLinks] = React.useState(false);

  const toggleLinks = () => {
    setShowLinks((link) => !link);
  };

  const rollToSection = (idSection) => {
    const section = document.getElementById(idSection);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className={styles.container}>
      <section className={styles.navbar}>
        <a href="#home" onClick={(e) => rollToSection(e, "home")}>
          <img
            className={styles.image}
            src="/images/logo.png"
            alt="Logo de uma empresa fictícia"
          />
        </a>

        <nav className={showLinks ? styles.showNav : styles.hideNav}>
          <ul>
            <li>
              <a href="#home" onClick={(e) => rollToSection(e, "home")}>
                Home
              </a>
            </li>
            <li>
              <a href="#menu" onClick={(e) => rollToSection(e, "menu")}>
                Menu
              </a>
            </li>
            <li>
              <a href="#contato" onClick={(e) => rollToSection(e, "contato")}>
                Contato
              </a>
            </li>
          </ul>
        </nav>

        <i
          className={`fa-solid ${showLinks ? "fa-xmark" : "fa-bars"} ${styles.menu}`}
          onClick={toggleLinks}
        ></i>

        <img src="/images/search.png" alt="Search icon" />
        <img src="/images/shopping-cart.png" alt="Shopping cart icon" />

        <button>Sign in</button>
      </section>
    </div>
  );
}
