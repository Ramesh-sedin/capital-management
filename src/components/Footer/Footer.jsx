import * as React from "react"
import "../Footer/footer.scss"
import fb from "../../images/fb.svg"
import linkedIn from "../../images/linked-in.svg"
import youtube from "../../images/youtube.svg"
import insta from "../../images/insta.svg"


const Footer = () => {
    return(
        <div className="footer">
            <div className="container">
                <div className="address">
                    <p className="company-name">Amicorp Capital Management, S.G.E.I.C., S.A.U.</p> 
                    <p>Pau Claris, 165 3rd floor 08037 Barcelona Spain </p>
                    <p>email@example.com</p> <a href="tel:+34 932 417 563">+34 932 417 563</a>
                </div>
                <div className="social-icons">
                    <a href="#"><img src={fb} alt="social-media-icons" /></a>
                    <a href="#"><img src={linkedIn} alt="social-media-icons" /></a>
                    <a href="#"><img src={youtube} alt="social-media-icons" /></a>
                    <a href="#"><img src={insta} alt="social-media-icons" /></a>
                </div>
                <div className="footer-notes">
                    <p>© 2025 Amicorp Capital Management, S.G.E.I.C., S.A.U.. All Rights Reserved.</p>
                    <ul>
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Terms of Service</a></li>
                        <li><a href="#">Cookie Policy</a></li>
                    </ul>
                </div>
            </div>
        </div>
    )
}
export default Footer;