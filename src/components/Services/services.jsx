import React, { useEffect } from "react";
import "../Services/services.scss";

const ServicesSection = () => {
  // Sample data array for left and right columns with matching titles and content
  const sections = [
    {
      title: "checking 1",
      content:
        "We offer a range of corporate management, fiduciary, and compliance services that add an extra layer of support and expertise to help you maintain, protect, improve and grow your assets and investments.",
    },
    {
      title: "checking 2",
      content:
        "We offer a range of corporate management, fiduciary, and compliance services that add an extra layer of support and expertise to help you maintain, protect, improve and grow your assets and investments.",
    },
    {
      title: "checking 3",
      content:
        "We offer a range of corporate management, fiduciary, and compliance services that add an extra layer of support and expertise to help you maintain, protect, improve and grow your assets and investments.",
    },
  ];

  useEffect(() => {
    const leftChapters = document.querySelectorAll(".service_container_left_item_info");
    const rightCol = document.querySelectorAll(".service_container_right_item");

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the first one that's intersecting
        const visibleEntry = entries.find((e) => e.isIntersecting);
        if (visibleEntry) {
          leftChapters.forEach((el) => {
            el.classList.toggle("active", el.id === visibleEntry.target.id);
          });
        }
      },
      { rootMargin: "0px 0px -50% 0px", threshold: 0.5 }
    );    

    rightCol.forEach((card) => observer.observe(card));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="service_container section-block-gap-v2">
      <div className="service_container_left">
        <div className="service_container_left_container">
          <h2 className="service_container_left_header">Our solutions</h2>
          <div className="service_container_left_item">
            {sections.map((section, index) => (
              <div
                key={index}
                className="service_container_left_item_info"
                id={`section-${index}`} // Matching id for linking active states
              >
                <div className="service_container_left_item_info_line line"></div>
                <h3 className="service_container_left_item_info_title">{section.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="service_container_right">
        {sections.map((section, index) => (
          <div
            key={index}
            className="service_container_right_item"
            id={`section-${index}`} // Matching id for linking active states
          >
            <h3 className="service_container_right_item_heading">{section.title}</h3>
            {/* Uncomment and provide image when needed */}
            {/* <GatsbyImage
              image={section.info_img?.localFile.childImageSharp.gatsbyImageData}
              alt="services-image"
              objectFit="cover"
              objectPosition={"center"}
            /> */}
            <div className="service_container_right_item_title">{section.content}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesSection;
