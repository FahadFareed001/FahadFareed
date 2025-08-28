"use client";
import { context } from "@/context/context";
import TrueManLayout from "@/layout/TrueManLayout";
import { useContext, useEffect } from "react";

const portfolioItems = [
  { id: 1, img: "/img/portfolio/Air_Temperature_Professional.jpg", title: "Air_Temperature website" },
  { id: 2, img: "/img/portfolio/City-Circa-Website.jpg", title: "City-Circa-Website" },
  { id: 3, img: "/img/portfolio/Alexa Fran - Brilliant Brand Management.png", title: "Alexa Fran - Brilliant Brand Management" },
  { id: 5, img: "/img/portfolio/Brookman Heating – 7.png", title: "Brookman Heating" },
  { id: 6, img: "/img/portfolio/Digital Wellness Consulting.png", title: "Digital Wellness Consulting" },
  { id: 7, img: "/img/portfolio/Email Design For Logo Evoke.png", title: "Email Design For Logo Evoke" },
  { id: 8, img: "/img/portfolio/Employee Connects Revision v.1.png", title: "Employee Connects Revision v.1 " },
  { id: 9, img: "/img/portfolio/DRMCPOWELL -- Alexa Fran – 2 Revision v.1.png", title: "DRMCPOWELL -- Alexa Fran – 2 " },
  { id: 10, img: "/img/portfolio/Fancy Beauty.png", title: "Fancy Beauty" },
   { id:4, img: "/img/portfolio/Fierce Steel Structures Revision v.1.png", title: "Fierce Steel Structures Revision v.1" },
];

const Index = () => {
  const { banner_image_function, page_info_function } = useContext(context);
  useEffect(() => {
    banner_image_function("/img/banner2.jpg");
    page_info_function("Recent work<br>performed", "portfolio", "portfolio");
  }, []);
  return (
    <TrueManLayout>
      <div className="row">
        {portfolioItems.map((item) => (
          <div className="col-lg-6" key={item.id}>
            {/* portfolio item */}
            <a
              data-fancybox="portfolio"
              href={item.img}
              className="trm-portfolio-item trm-scroll-animation"
              data-scroll
              data-scroll-offset={40}
              data-cat="icon"
            >
              <div className="trm-cover-frame">
                <img className="trm-cover" src={item.img} alt="item" />
              </div>
              <div className="trm-item-description">
                <h6>{item.title}</h6>
                <div className="trm-zoom-icon">
                  <i className="fas fa-search-plus" />
                </div>
              </div>
            </a>
            {/* portfolio item end */}
          </div>
        ))}
      </div>
    </TrueManLayout>
  );
};
export default Index;
