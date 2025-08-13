import React, { useRef, useEffect } from "react";
import "../AdvisorModal/advisorModal.scss"
import Arrow from "../Arrows/arrow";
import { GatsbyImage } from "gatsby-plugin-image";
// import ContactButtons from "../ContactButtons/ContactButtons";
// import Icons from "../Icons/Icons";
import close from "../../images/close-icon.svg"
const AdvisorModal = ({ individualMember, visible, closeModal }) => {
	const modalRef = useRef(null);

	const handleClickOutside = (event) => {
		if (modalRef.current && !modalRef.current.contains(event.target)) {
			closeModal();
		}
	};

	useEffect(() => {
		if (visible) {
			document.addEventListener("mousedown", handleClickOutside);
			if (modalRef.current) {
				modalRef.current.scrollTop = 0;
			}
		} else {
			document.removeEventListener("mousedown", handleClickOutside);
		}
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, [visible]);

	return (
		<div className={`advisor_modal ${visible ? "visible" : ""}`}>
			{visible && (
				<div
					className={`mob_close ${visible ? "visible" : ""} `}
					onClick={closeModal}
				>
					<img src={close} alt="close" />
				</div>
			)}
			<div>
				<div
					className={`modal-container ${
						visible ? "visible" : ""
					}`}
					ref={modalRef}
				>
                    
					<div className="close_icon" onClick={closeModal}>
                        <img src={close} alt="close" />
					</div>
					<div className="info">
						<div className="info-left">
                            <p>image placeholder</p>
							{/* {individualMember?.avatar?.localFile.childImageSharp
								.gatsbyImageData && (
								<GatsbyImage
									image={
										individualMember?.avatar?.localFile.childImageSharp
											.gatsbyImageData
									}
									alt="advisors"
								/>
							)} */}
						</div>
						<div className="info-right">
							<div className="header">
								<h3>test</h3>
								<div className="info-bottom">
									<p>testing</p>
									{/* {individualMember.location && (
										<div
											className="info-bottom-info"
										>
											<Icons
												width={18}
												height={18}
												color={"dark"}
												type={"location"}
											/>
											<p>{individualMember.location}</p>
										</div>
									)} */}
								</div>
							</div>
							<div className="info-right-body">
								<p
									
									className="info-right-body-info"
								>ddd</p>

								<div className="info-right-body-contact">
                                    <p>qwerty</p>
									{/* {individualMember.email && (
										<div>
											<ContactButtons
												email={individualMember.email}
												emailButton
											/>
										</div>
									)} */}
									{/* {individualMember.contact_number && (
										<div>
											<ContactButtons
												contactButton
												number={individualMember.contact_number}
											/>
										</div>
									)} */}
								</div>
							</div>
						</div>
					</div>
					{/* {individualMember.offices?.length > 0 && (
						<div className="offices">
							<h3 className="offices-header">
								My offices
							</h3>
							<div className="offices-grid">
								{individualMember.offices?.map((el, i) => (
									<div className="offices-grid-item">
										<div
											className="offices-grid-item-info"
										>
											<h4>{el.label}</h4>
											<Arrow size={16} color={"light"} />
										</div>
										<p>{el.title}</p>
										<Button
											type={"secondary"}
											text={"View office page"}
											link={`office/${el.slug}`}
										/>
									</div>
								))}
							</div>
						</div>
					)} */}
				</div>
			</div>
		</div>
	);
};

export default AdvisorModal;
