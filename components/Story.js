const Story = () => {
  return (
    <div className="row">
      <div className="col-lg-12">
        {/* title */}
        <h5 className="trm-mb-40 trm-title-with-divider">
          My story <span data-number={1} />
        </h5>
        {/* quote */}
        <blockquote
          className="trm-scroll-animation"
          data-scroll=""
          data-scroll-offset={40}
        >
          I'm a web developer and designer who loves building clean, responsive, and user-friendly websites. I combine creative design with solid code to create digital experiences that look great and work smoothly. Let's build something amazing together.
        </blockquote>
        {/* quote end */}
      </div>
    </div>
  );
};
export default Story;
