import * as React from "react"
import Layout from "../components/layout"
import Seo from "../components/seo"
import map from "../images/ami-map.png"
import OurTeam from "../components/Team/team"
import ServicesSection from "../components/Services/services"
import Contact from "../components/Contact/contact"

const IndexPage = () => (
  <Layout>
    <div className="body-wrapper">
      <div className="container">
        <div className="about-us section-block-gap">
          <p>About us</p>
          <div className="content">
            <p>Today's investors, asset managers, and family offices are looking for access to high-potential markets, streamlined regulatory pathways, and partners they can trust to manage complexity with precision.</p>

            <p>At Amicorp Capital Management (“ACM”), we empower you to invest with clarity, flexibility, and confidence. Whether you're exploring opportunities in Real Estate or Private Equity, especially in Emerging Markets, we provide the infrastructure and expertise.</p>

            <p>As a licensed EU Alternative Investment Fund Manager (“AIFM”) and part of the globally recognised Amicorp Group, we offer full regulatory coverage, cross-border fund access, and responsible investment practices, all backed by over 30 years of global experience.</p>
          </div>
        </div>
      </div>
      <section className="services">
        <ServicesSection />
      </section>
      <section className="why-amicorp">
        <div className="container">
          <div className="amicorp-overview">
            <div className="content">
              <h1>Why Amicorp?</h1>
              <p>With over 30 years of international experience, Amicorp provides tailored solutions, regulatory expertise, and seamless execution. Whether you're entering the EU market or expanding globally, we offer end-to-end support with full compliance assurance.</p>
            </div>
            <div className="img">
              <img src={map} alt="map" />
            </div>
          </div>
        </div>
      </section>
      <section className="meet-team ">
        <div className="container">
          <OurTeam />
        </div>
      </section>
      <section className="get-touch section-block-gap-v2">
        <div className="container">
          <Contact />
        </div>
      </section>
    </div>
  </Layout>
)

export const Head = () => <Seo title="Home" />

export default IndexPage
