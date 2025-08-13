/**
 * Layout component that queries for data
 * with Gatsby's useStaticQuery component
 *
 * See: https://www.gatsbyjs.com/docs/how-to/querying-data/use-static-query/
 */


import { useStaticQuery, graphql } from "gatsby"
import React, { useEffect } from "react";
import Header from "../components/Header/Header"
import Footer from "./Footer/footer"

const Layout = ({ children }) => {
  const data = useStaticQuery(graphql`
    query SiteTitleQuery {
      site {
        siteMetadata {
          title
        }
      }
    }
  `)
  useEffect(() => {
    const max = 1920;
    const el = document.querySelector(".body-wrapper");
  
    const scale = () => {
      let scaleVal = window.innerWidth / max;
      scaleVal = scaleVal > 1 ? scaleVal : 1;
      el.style.zoom = scaleVal;
    };
  
    scale();
  
    const handleResize = () => {
      scale();
    };
    window.addEventListener("resize", handleResize);
  
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  return (
    <>
      <div className="body-wrapper">
        <Header siteTitle={data.site.siteMetadata?.title || `Title`} />
        <div>
          <main>{children}</main>
          <Footer />
        </div>
      </div>
    </>
  )
}

export default Layout
