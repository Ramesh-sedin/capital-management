import React from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import "../Team/team.scss";
import member1 from "../../images/member2.jpg"
import IconWithSlideText from "../IconWithSlideText/iconWithSlideText";
import { useModal } from '../../context/context';
import AdvisorModal from "../AdvisorModal/AdvisorModal";

const OurTeam = () => {
  console.log("AdvisorModal:", AdvisorModal);
console.log("IconWithSlideText:", IconWithSlideText);
  const membersData = [
    {
      id: 1,
      name: "Francisco Donada",
      designation: "Commercial Director - Sales",
      location: "Spain",
      info: "Some bio here...",
      avatar: {}, // optional image data
      offices: []
    },
    // ...more members
  ];
  const breakpoints = {
    340: {
      slidesPerView: 1.2,
      spaceBetween: 10,
    },
    992: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
  };
 
  const { handleModal, modalData, closeModal, visible } = useModal(
    {},
    false,
    membersData

  );
  const leftArrow = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="36"
      height="36"
      id="left-arrow"
    >
      <path
        fill="#fff"
        d="m12.3 17.71 6.486 6.486a1 1 0 0 0 1.414-1.414L14.418 17l5.782-5.782a1 1 0 0 0-1.414-1.414L12.3 16.29a.997.997 0 0 0-.292.71c0 .258.096.514.292.71z"
      ></path>
    </svg>
  );

  const rigtArrow = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="26"
      height="26"
      fill="none"
      id="right-arrow"
    >
      <path
        fill="#fff"
        fill-rule="evenodd"
        d="M8.306 18.694c.408.408 1.07.408 1.478 0l5.913-5.9A1.04 1.04 0 0 0 16 11.97a1.04 1.04 0 0 0-.306-.761l-5.91-5.904a1.046 1.046 0 0 0-1.478 0 1.043 1.043 0 0 0 0 1.476l5.227 5.22-5.227 5.217a1.042 1.042 0 0 0 0 1.475Z"
        clip-rule="evenodd"
      ></path>
    </svg>
  );
  return(
    <>
      <div className="team-content section-block-gap">
        <Swiper
          breakpoints={breakpoints}
          modules={[Navigation]}
          navigation={{
            nextEl: '.my-next-button-class',
            prevEl: '.my-prev-button-class',
          }}
          slidesPerView={3}
          onSlideChange={() => console.log('slide change')}
          onSwiper={(swiper) => console.log(swiper)}
        >
          <SwiperSlide>
            <div className="meet-team-content">
              <h1>Meet our team</h1>
              <p>Our team is the foundation of our success. With decades of collective experience in fund management, Real Estate, Private Equity, and risk management, we bring deep expertise and a proactive approach to each investment opportunity with a client-centric focus.</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
          <div className="member" onClick={() => handleModal(1)}>
              <IconWithSlideText />
              <img src={member1} alt="member" />
              <div className="member-info">
                <h1>Francisco Donada</h1>
                <p>Commercial Director - Sales</p>
              </div>
              
            </div>
          </SwiperSlide>
          <SwiperSlide>
          <div className="member" onClick={() => handleModal(1)}>
              <IconWithSlideText />
              <img src={member1} alt="member" />
              <div className="member-info">
                <h1>Francisco Donada</h1>
                <p>Commercial Director - Sales</p>
              </div>
              
            </div>
          </SwiperSlide>
        </Swiper>
        {/* <div className="my-next-button-class">{rigtArrow}</div>
        <div className="my-prev-button-class">{leftArrow}</div> */}
        <AdvisorModal
        individualMember={modalData}
        visible={visible}
        closeModal={closeModal}
      />
      </div>
    </>
  )
}

export default OurTeam;