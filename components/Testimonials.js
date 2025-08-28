import { sliderProps } from "@/utility/sliderProps";
import { Swiper, SwiperSlide } from "swiper/react";
const Testimonials = () => {
  return (
    <div className="row">
      <div className="col-lg-12">
        {/* title */}
        <h5 className="trm-mb-40 trm-title-with-divider">
          Testimonials <span data-number={9} />
        </h5>

        {/* testimonials slider */}
        <Swiper
          {...sliderProps.testimonials}
          className="swiper-container trm-testimonials-slider trm-scroll-animation"
          data-scroll=""
          data-scroll-offset={40}
        >
          <SwiperSlide className="swiper-slide">
            <div
              className="trm-testimonial-card"
              data-swiper-parallax=""
              data-swiper-parallax-scale=".8"
              data-swiper-parallax-opacity={0}
              data-swiper-parallax-duration={800}
            >
              <div className="trm-testimonial-author">
                <img src="/img/basit.jpg" alt="Client" />
                <h6 className="trm-mb-15">Mr. Basit Khalil</h6>
                <div className="trm-text-sm trm-accent-color">
                 
                </div>
              </div>
              <div className="trm-testimonial-text">
                <p>
                  “…Fully satisfied with the performance and professional approach toward project management and software development…”
                </p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="swiper-slide">
            <div
              className="trm-testimonial-card"
              data-swiper-parallax=""
              data-swiper-parallax-scale=".8"
              data-swiper-parallax-opacity={0}
              data-swiper-parallax-duration={800}
            >
              <div className="trm-testimonial-author">
                <img src="/img/Fatema.jpg" alt="Client" />
                <h6 className="trm-mb-15">Dr. Najia Ashraf</h6>
                <div className="trm-text-sm trm-accent-color">
                  
                </div>
              </div>
              <div className="trm-testimonial-text">
                <p>
                  “For that, Fahad  has  supported me so much in terms of making my website, managing my social media pages, and their maintenance… I'm a very happy customer.”
                </p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="swiper-slide">
            <div
              className="trm-testimonial-card"
              data-swiper-parallax=""
              data-swiper-parallax-scale=".8"
              data-swiper-parallax-opacity={0}
              data-swiper-parallax-duration={800}
            >
              <div className="trm-testimonial-author">
                <img src="/img/Dr Abdul Haseeb.jpg" alt="Client" />
                <h6 className="trm-mb-15">Dr Abdul Haseeb</h6>
                <div className="trm-text-sm trm-accent-color">
                
                </div>
              </div>
              <div className="trm-testimonial-text">
                <p>
                 “…I am a happy customer … they help me to achieve my target. If you are looking for one‑stop solution … my recommendation is fahadfareed.
                </p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="swiper-slide">
            <div
              className="trm-testimonial-card"
              data-swiper-parallax=""
              data-swiper-parallax-scale=".8"
              data-swiper-parallax-opacity={0}
              data-swiper-parallax-duration={800}
            >
              <div className="trm-testimonial-author">
                <img src="/img/Faraz Ali.jpg" alt="Client" />
                <h6 className="trm-mb-15">Faraz Ali</h6>
                <div className="trm-text-sm trm-accent-color">
                  
                </div>
              </div>
              <div className="trm-testimonial-text">
                <p>
                  “Their attention to detail and commitment to excellence made our website stand out. A team you can trust for outstanding web design!”
                </p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="swiper-slide">
            <div
              className="trm-testimonial-card"
              data-swiper-parallax=""
              data-swiper-parallax-scale=".8"
              data-swiper-parallax-opacity={0}
              data-swiper-parallax-duration={800}
            >
              <div className="trm-testimonial-author">
                <img src="/img/syed usman ali.jpg" alt="Client" />
                <h6 className="trm-mb-15">Syed Usman Ali Shah</h6>
                <div className="trm-text-sm trm-accent-color">
                
                </div>
              </div>
              <div className="trm-testimonial-text">
                <p>
                  "They are extremely responsive, professional and delivered ahead of schedule. The quality of his work was excellent.
                  
                </p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="swiper-slide">
            <div
              className="trm-testimonial-card"
              data-swiper-parallax=""
              data-swiper-parallax-scale=".8"
              data-swiper-parallax-opacity={0}
              data-swiper-parallax-duration={800}
            >
              <div className="trm-testimonial-author">
                <img src="/img/syed mujeeb.jpg" alt="Client" />
                <h6 className="trm-mb-15">Syed Mujeeb</h6>
                <div className="trm-text-sm trm-accent-color">
                  
                </div>
              </div>
              <div className="trm-testimonial-text">
                <p>
                  Mr. fahad is highly cooperative and experienced in web development industry, SEO and Digital Marketing.".
                </p>
              </div>
            </div>
          </SwiperSlide>
          <div className="trm-slider-navigation">
            <div className="trm-testimonials-slider-prev trm-btn trm-btn-circle">
              <i className="fas fa-arrow-left" />
            </div>
            <div className="trm-testimonials-slider-next trm-btn trm-btn-circle">
              <i className="fas fa-arrow-right" />
            </div>
          </div>
        </Swiper>
        {/* testimonials slider end */}
      </div>
    </div>
  );
};
export default Testimonials;
1