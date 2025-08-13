import * as React from "react"
import * as styles from "../Header/header.module.scss"
import Logo from "../../images/amicorp-logo.svg";
import Banner from "../../images/banner.png";
const Header = () => (
  <>
  <header>
    <div className={`${styles.header}`}>
      <div className={`container ${styles.headerContainer}`}>
        <div className="flex">
          <img src={Logo} alt="logo"/>
        </div>
        <div className={`${styles.headerTitle}`}>
          <p>ManCo Services</p>
          <h1>Providing AIF<br/> Solutions Across EU</h1>
          <a href="#" className={styles.btnBanner}>Get in touch</a>
        </div>
      </div>
    </div>
    <div className={`${styles.imageContainer}`}>
      <div className="container">
        <div className={styles.bannerImage}>
          <img src={Banner} alt="logo"/>
          <p>— Invest with Confidence in Real Estate and Private Markets Across the EU</p>
        </div>
      </div>
    </div>
  </header>
 </>
)

export default Header
