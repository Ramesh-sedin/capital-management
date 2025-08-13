import React from "react";
import "../Contact/contact.scss";

const Contact = () => {
	return(
		<>
			<div className="contact-details">
				<div className="contact-content">
					<h2>Get in touch</h2>
					<p>To find out more about how Amicorp can support your pan-European investment strategies, get in touch with the team</p>
				</div>
				<div className="contact-form">
				<iframe
					aria-label="Career Page Form"
					frameBorder="0"
					style={{ height: "575px", width: "99%", border: "none" }}
					src="https://forms.zohopublic.eu/zohopeople40/form/CareerPageForm/formperma/eclRamd2dWW4rbcIcyYbA0ooIb_3CA2MBYGp_56EYyY"
				></iframe>
				</div>
			</div>
		</>
	)
}

export default Contact;