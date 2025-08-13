import React from "react";
import '../IconWithSlideText/icon.scss';

const IconWithSlideText = () => {
	const plusIcon = (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width="41"
			height="40"
			viewBox="0 0 41 40"
			fill="none"
			className="plus_icon"
		>
			<rect x="10.5" y="18.5" width="20" height="3" fill="#152868" />
			<rect
				width="20"
				height="3"
				transform="matrix(-4.37114e-08 -1 -1 4.37114e-08 22 30)"
				fill="#152868"
			/>
		</svg>
	);
	return (
        <div className="read-more-icon">
            <div className="icon_slide">
                <div className="wrapper">
                    <div className="content icon_text">
                        <p className="text">Read bio</p>
                    </div>
                    <div className="icon icon_wrapper">
                        {plusIcon}
                    </div>
                </div>
            </div>
        </div>
	);
};

export default IconWithSlideText;
