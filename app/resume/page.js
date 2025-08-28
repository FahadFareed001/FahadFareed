"use client";
import { context } from "@/context/context";
import TrueManLayout from "@/layout/TrueManLayout";
import { useContext, useEffect } from "react";
const Index = () => {
  const { banner_image_function, page_info_function } = useContext(context);
  useEffect(() => {
    banner_image_function("/img/banner2.jpg");
    page_info_function("My Skills<br>and History", "resume", "resume");
  }, []);
  return (
    <TrueManLayout>
      {/* skills */}
      <div className="row">
        <div className="col-lg-6">
          <div
            className="trm-skill-card trm-scroll-animation trm-active-el"
            data-scroll
            data-scroll-offset={80}
          >
           
            <div>
              <div className="trm-skill-header">
                <h6 className="trm-mb-15">Hindi/Urdu</h6>
                <span className="trm-label trm-label-light">80%</span>
              </div>
              <div className="trm-progressbar-frame">
                <div className="trm-progressbar p90" />
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div
            className="trm-skill-card trm-scroll-animation trm-active-el"
            data-scroll
            data-scroll-offset={80}
          >
           
            <div>
              <div className="trm-skill-header">
                <h6 className="trm-mb-15">English</h6>
                <span className="trm-label trm-label-light">60%</span>
              </div>
              <div className="trm-progressbar-frame">
                <div className="trm-progressbar p60" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* skills end */}
      {/* skills */}
      <div className="row">
        <div className="col-lg-6">
          <div
            className="trm-skill-card trm-scroll-animation trm-active-el"
            data-scroll
            data-scroll-offset={40}
          >
            <div className="trm-mb-40">
              <div className="trm-skill-header">
                <h6 className="trm-mb-15">WordPress</h6>
                <span className="trm-label trm-label-light">100%</span>
              </div>
              
              <div className="trm-progressbar-frame">
                <div className="trm-progressbar p100" />
              </div>
            </div>
             <div className="trm-mb-40">
              <div className="trm-skill-header">
                <h6 className="trm-mb-15">Html</h6>
                <span className="trm-label trm-label-light">100%</span>
              </div>
              
              <div className="trm-progressbar-frame">
                <div className="trm-progressbar p100" />
              </div>
            </div>
            <div className="trm-mb-40">
              <div className="trm-skill-header">
                <h6 className="trm-mb-15">CSS</h6>
                <span className="trm-label trm-label-light">100%</span>
              </div>
              <div className="trm-progressbar-frame">
                <div className="trm-progressbar p100" />
              </div>
            </div>
            <div>
              <div className="trm-skill-header">
                <h6 className="trm-mb-15">MERN </h6>
                <span className="trm-label trm-label-light">80%</span>
              </div>
              <div className="trm-progressbar-frame">
                <div className="trm-progressbar p80" />
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div
            className="trm-skill-card trm-scroll-animation trm-active-el"
            data-scroll
            data-scroll-offset={40}
          >
            <div className="trm-mb-40">
              <div className="trm-skill-header">
                <h6 className="trm-mb-15">jQuery</h6>
                <span className="trm-label trm-label-light">90%</span>
              </div>
              <div className="trm-progressbar-frame">
                <div className="trm-progressbar p90" />
              </div>
            </div>
            <div className="trm-mb-40">
              <div className="trm-skill-header">
                <h6 className="trm-mb-15">Vue js</h6>
                <span className="trm-label trm-label-light">70%</span>
              </div>
              <div className="trm-progressbar-frame">
                <div className="trm-progressbar p70" />
              </div>
            </div>
             <div className="trm-mb-40">
              <div className="trm-skill-header">
                <h6 className="trm-mb-15">React.js</h6>
                <span className="trm-label trm-label-light">70%</span>
              </div>
              <div className="trm-progressbar-frame">
                <div className="trm-progressbar p70" />
              </div>
            </div>
            <div>
              <div className="trm-skill-header">
                <h6 className="trm-mb-15">Js</h6>
                <span className="trm-label trm-label-light">60%</span>
              </div>
              <div className="trm-progressbar-frame">
                <div className="trm-progressbar p60" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* skills end */}
      {/* knowledge */}
      <div className="row">
        <div className="col-lg-12">
          {/* title */}
          <h5 className="trm-mb-40 trm-title-with-divider">
            knowledge <span data-number={2} />
          </h5>
        </div>
        <div className="col-lg-12">
          <div className="trm-card">
            <div className="row">
              <div className="col-lg-4">
                <ul className="trm-list">
                  <li>Photoshop</li>
                  <li>Video Edditing </li>
                  <li>Figma</li>
                </ul>
              </div>
              <div className="col-lg-4">
                <ul className="trm-list">
                  <li>tailwind</li>
                  <li>Sass</li>
                  <li>Bootstrap</li>
                </ul>
              </div>
              <div className="col-lg-4">
                <ul className="trm-list">
                  <li>Bootstrap</li>
                  <li>React js</li>
                  <li>Vue js</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* history */}
      <div className="row">
        <div className="col-lg-12">
          {/* title */}
          <h5 className="trm-mb-40 trm-title-with-divider">
            Employment History <span data-number={3} />
          </h5>
        </div>
        <div className="col-lg-6">
          {/* timeline */}
          <div className="trm-timeline">
            <div
              className="trm-timeline-item trm-scroll-animation trm-active-el"
              data-scroll
              data-scroll-offset={40}
            >
              <div className="trm-timeline-mark-light" />
              <div className="trm-timeline-mark" />
              <div className="trm-a trm-timeline-content">
                <div className="trm-card-header">
                  <div className="trm-left-side">
                    <h6 className="trm-mb-15">WordPress Developer</h6>
                    <div className="trm-text-sm trm-accent-color trm-mb-15">
                      <i>jan 2018 - may 2020</i>
                    </div>
                  </div>
                </div>
                <div className="trm-mb-20">
                  At Codemynt, I developed custom WordPress themes from scratch, handled full functionality, and ensured every website was responsive, secure, and bug-free. I also optimized code and collaborated closely with the design team.
                </div>
                <a
                  data-fancybox
                  href="files/diploma.jpg"
                  className="trm-label trm-label-color"
                >
                </a>
              </div>
            </div>
            <div
              className="trm-timeline-item trm-scroll-animation trm-active-el"
              data-scroll
              data-scroll-offset={40}
            >
              <div className="trm-timeline-mark-light" />
              <div className="trm-timeline-mark" />
              <div className="trm-a trm-timeline-content">
                <div className="trm-card-header">
                  <div className="trm-left-side">
                    <h6 className="trm-mb-15">React Developer </h6>
                    <div className="trm-text-sm trm-accent-color trm-mb-15">
                      <i>may 2022 - augest 2023</i>
                    </div>
                  </div>
                </div>
                <div className="trm-mb-20">
                  At Veltrix Labs, I worked as a React Developer where I helped build and maintain user interfaces using React.js. My tasks included creating components, managing props and state, working with APIs, and fixing basic UI bugs. I also collaborated with the backend team to connect frontend features.
                </div>
                <a
                  data-fancybox
                  href="files/diploma.jpg"
                  className="trm-label trm-label-color"
                >
              
                </a>
              </div>
            </div>
          </div>
          {/* timeline end */}
        </div>
        <div className="col-lg-6">
          <div className="trm-timeline">
            <div
              className="trm-timeline-item trm-scroll-animation trm-active-el"
              data-scroll
              data-scroll-offset={40}
            >
              <div className="trm-timeline-mark-light" />
              <div className="trm-timeline-mark" />

            </div>
            <div
              className="trm-timeline-item trm-scroll-animation trm-active-el"
              data-scroll
              data-scroll-offset={40}
            >
              <div className="trm-timeline-mark-light" />
              <div className="trm-timeline-mark" />
              <div className="trm-a trm-timeline-content">
                <div className="trm-card-header">
                  <div className="trm-left-side">
                    <h6 className="trm-mb-15">UI/UX Designer</h6>
                    <div className="trm-text-sm trm-accent-color trm-mb-15">
                      <i>sep 2023 - jan 2024</i>
                    </div>
                  </div>
                </div>
                <div>
                 As a freelance UI/UX Designer, I created wireframes, mockups, and simple user flows. I used Figma to design clean interfaces and collaborated with developers to ensure correct implementation.
                </div>
              </div>
            </div>
            <div
              className="trm-timeline-item trm-scroll-animation trm-active-el"
              data-scroll
              data-scroll-offset={40}
            >
              <div className="trm-timeline-mark-light" />
              <div className="trm-timeline-mark" />
              <div className="trm-a trm-timeline-content">
                <div className="trm-card-header">
                  <div className="trm-left-side">
                    <h6 className="trm-mb-15">Graphic Designer/Label Designer</h6>
                    <div className="trm-text-sm trm-accent-color trm-mb-15">
                      <i>March 2024 (Current)</i>
                    </div>
                  </div>
                </div>
                <div> worked as a Graphic and Label Designer where I created product labels, packaging designs, and marketing graphics. I used tools like Adobe Illustrator and Photoshop to design clean, print-ready visuals based on brand guidelines.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* history end */}
    </TrueManLayout>
  );
};
export default Index;
