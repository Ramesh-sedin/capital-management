import { useState, useEffect } from "react";

export function useModal(
	initialModalData = {},
	initialVisible = false,
	initialData = []
) {
	const [modalData, setModalData] = useState(initialModalData);
	const [visible, setVisible] = useState(initialVisible);
	const [data, setData] = useState(initialData);

	useEffect(() => {
		if (visible) {
			document.documentElement.classList.add("no-scroll");
		} else {
			// Remove class to allow background scrolling
			document.documentElement.classList.remove("no-scroll");
		}

		// Cleanup on component unmount or when visibility changes
		return () => {
			document.documentElement.classList.remove("no-scroll");
		};
	}, [visible]);

	const closeModal = () => {
		setVisible(false);
	};

	const handleModal = (elementId) => {
		const singleMember = data?.find((el) => el?.id === elementId);
		if (singleMember) {
			setModalData(singleMember);
			setVisible(true);
		}
	};

	return {
		modalData,
		visible,
		closeModal,
		handleModal,
	};
}
