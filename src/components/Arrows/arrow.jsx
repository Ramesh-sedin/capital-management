// Arrow.js
import React from "react";

const Arrow = ({ size, color }) => {
	const theme = color === "dark" ? "#dee6ec" : "#152868";
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width={size}
			height={size}
			viewBox="0 0 24 24"
			fill="none"
		>
			<g clipPath="url(#clip0_6459_25048)">
				<path d="M3 2H22V21" stroke={theme} strokeWidth="4" />
				<path d="M22 2L1.5 22.5" stroke={theme} strokeWidth="4" />
			</g>
			<defs>
				<clipPath id="clip0_6459_25048">
					<rect width="24" height="24" fill="white" />
				</clipPath>
			</defs>
		</svg>
	);
};

export default Arrow;
