import "../Home/home.css";
import "../Home/about.css";
import "../Home/heading.css";
import "../Home/service.css";
import "../Home/flight.css";
import "../Home/journey.css";
import "../Home/carousel-line.css";
import "../Home/gridimg.css";
import "../Home/faq.css";
import "../Home/work.css";
import LogoImg from "../img/logo.png";
import BannerImg from "../img/banner-img.jpg";
import AboutMobileImg from "../img/about-mobile.png";
import HeadingCard1 from "../img/heading-card-1.png";
import HeadingCard2 from "../img/heading-card-2.png";
import HeadingCard3 from "../img/heading-card-3.png";
import FlightWheels from "../img/types-wheel.png";
import MakingJourneyImg from "../img/making-img.png";
import GridImg1 from "../img/grid-1.jpg";
import GridImg2 from "../img/grid-2.png";
import GridImg3 from "../img/grid-3.png";

function home() {
  return (
    <>
      <div className="Landingpage-main">
        {/* Navbar */}
        <nav className="navbar navbar-main">
          <div className="logo navbar-logo">
            <img
              src={LogoImg}
              alt="logo"
            />
          </div>

          <ul className="nav-links">
            <li className="active"><strong>Home</strong></li>
            <li>Menu 2</li>
            <li>Menu 3</li>
            <li>Menu 4</li>
            <li>Menu 5</li>
          </ul>
        </nav>

        <div className="container-fluid">
          {/* banner Section */}
          <section className="banner-container">
            <div className="banner-overlay"></div>

            <img
              className="hero-image"
              src={BannerImg}
              alt="airport"
            />

            <div className="banner-content">
              <h1>
                A three line content will
                <br />
                be coming here just like
                <br />
                the design
              </h1>

              <p>
                Lorem ipsum dolor sit amet consectetur. Felis amet massa quis
                eget magna nunc pellentesque ac urna. Quam consectetur etiam eu
                gravida quis elementum.
              </p>

              <button>
                Book Now  <span class="arrow-icon bg-white" style={{ color: "#1111b5" }}>
                <i class="fa-solid fa-arrow-right"></i>
              </span>
              </button>
            </div>
          </section>

          {/* about Section */}
          <section className="about-section mt-5">
            <div className="row">
              <div className="col-md-6 text-center">
                <img
                  src={AboutMobileImg}
                  alt="mobile ui"
                  className="mobile-image"
                />
              </div>
              <div className="col-md-6">
                <div className="about-content mt-5 pt-5">
                  <h5>ABOUT US</h5>

                  <h1>
                    A three line content will
                    <br />
                    be coming here just like
                    <br />
                    the design
                  </h1>

                  <p>
                    Lorem ipsum dolor sit amet consectetur. Felis amet massa quis eget magna nunc pellentesque ac urna. Quam consectetur etiam eu gravida quis elementum.
                  </p>

                  <p>
                    Lorem ipsum dolor sit amet consectetur. Felis amet massa quis eget magna nunc pellentesque ac urna.
                  </p>

                  <p>
                    Lorem ipsum dolor sit amet consectetur. Felis amet massa quis eget magna nunc pellentesque ac urna.
                  </p>

                  <p>
                    Lorem ipsum dolor sit amet consectetur. Felis amet massa quis eget magna nunc pellentesque ac urna.
                  </p>

                  <button>
                    Learn More  <span class="arrow-icon bg-white" style={{ color: "#1111b5" }}>
                <i class="fa-solid fa-arrow-right"></i>
              </span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* heading section */}
        <section className="heading-section text-center mb-5">
          <div className="heading-img">
          </div>
          <div className="heading-contents">
            <h3><strong>Heading</strong></h3>
            <p>
              Lorem ipsum dolor sit amet consectetur. Felis amet massa quis eget magna nunc <br /> pellentesque ac urna. Quam consectetur etiam eu gravida quis elementum.
            </p>

            <div className="container">
              <div className="row">
                <div className="col-md-4">
                  <div className="card text-start p-4 border-0 shadow-lg">
                    <img src={HeadingCard1} alt="Heading Card 1" className="card-img-all" />
                    <h5><strong>Heading</strong></h5>
                    <p>Lorem ipsum dolor sit amet <br /> consectetur. Sit malesuada velit nisl <br /> etiam senectus cursus venenatis. </p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card text-start p-4 border-0 shadow-lg">
                    <img src={HeadingCard2} alt="Heading Card 2" className="card-img-all" />
                    <h5><strong>Heading</strong></h5>
                    <p>Lorem ipsum dolor sit amet <br /> consectetur. Sit malesuada velit nisl <br /> etiam senectus cursus venenatis. </p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card text-start p-4 border-0 shadow-lg">
                    <img src={HeadingCard3} alt="Heading Card 3" className="card-img-all" />
                    <h5><strong>Heading</strong></h5>
                    <p>Lorem ipsum dolor sit amet <br /> consectetur. Sit malesuada velit nisl <br /> etiam senectus cursus venenatis. </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* services */}
        <div className="services-section text-center mb-5 container">
          <div className="services-contents text-start" style={{ marginTop: "100px" }}>
            <h3><strong>Services</strong></h3>
            <p>
              Lorem ipsum dolor sit amet consectetur. Felis amet massa quis eget magna nunc <br /> pellentesque ac urna. Quam consectetur etiam eu gravida quis elementum.
            </p>
          </div>
          <div className="row">
            <div className="col-md-4 text-start mt-4">
              <div class="card feature-card-wrapper border-0">

                <div class="feature-card-icon-box">

                  <img
                    src={HeadingCard1}
                    alt="airplane icon"
                  />

                </div>

                <div class="feature-card-content">
                  <h5><strong>Heading</strong></h5>

                  <p>
                    Lorem ipsum dolor sit amet <br /> consectetur.
                    Felis amet massa quis <br /> eget magna nunc
                    pellentesque ac <br /> urna. Quam consectetur
                  </p>

                </div>

              </div>

            </div>
            <div className="col-md-4 text-start mt-4">
              <div class="card feature-card-wrapper border-0">

                <div class="feature-card-icon-box">

                  <img
                    src={HeadingCard1}
                    alt="airplane icon"
                  />

                </div>

                <div class="feature-card-content">
                  <h5><strong>Heading</strong></h5>

                  <p>
                    Lorem ipsum dolor sit amet <br /> consectetur.
                    Felis amet massa quis <br /> eget magna nunc
                    pellentesque ac <br /> urna. Quam consectetur
                  </p>

                </div>

              </div>

            </div>
            <div className="col-md-4 text-start mt-4">
              <div class="card feature-card-wrapper border-0">

                <div class="feature-card-icon-box">

                  <img
                    src={HeadingCard1}
                    alt="airplane icon"
                  />

                </div>

                <div class="feature-card-content">
                  <h5><strong>Heading</strong></h5>

                  <p>
                    Lorem ipsum dolor sit amet <br /> consectetur.
                    Felis amet massa quis <br /> eget magna nunc
                    pellentesque ac <br /> urna. Quam consectetur
                  </p>

                </div>

              </div>

            </div>
            <div className="col-md-4 text-start mt-4">
              <div class="card feature-card-wrapper border-0">

                <div class="feature-card-icon-box">

                  <img
                    src={HeadingCard1}
                    alt="airplane icon"
                  />

                </div>

                <div class="feature-card-content">
                  <h5><strong>Heading</strong></h5>

                  <p>
                    Lorem ipsum dolor sit amet <br /> consectetur.
                    Felis amet massa quis <br /> eget magna nunc
                    pellentesque ac <br /> urna. Quam consectetur
                  </p>

                </div>

              </div>

            </div>
            <div className="col-md-4 text-start mt-4">
              <div class="card feature-card-wrapper border-0">

                <div class="feature-card-icon-box">

                  <img
                    src={HeadingCard1}
                    alt="airplane icon"
                  />

                </div>

                <div class="feature-card-content">
                  <h5><strong>Heading</strong></h5>

                  <p>
                    Lorem ipsum dolor sit amet <br /> consectetur.
                    Felis amet massa quis <br /> eget magna nunc
                    pellentesque ac <br /> urna. Quam consectetur
                  </p>

                </div>

              </div>

            </div>
            <div className="col-md-4 text-start mt-4">
              <div class="card feature-card-wrapper border-0">

                <div class="feature-card-icon-box">

                  <img
                    src={HeadingCard1}
                    alt="airplane icon"
                  />

                </div>

                <div class="feature-card-content">
                  <h5><strong>Heading</strong></h5>

                  <p>
                    Lorem ipsum dolor sit amet <br /> consectetur.
                    Felis amet massa quis <br /> eget magna nunc
                    pellentesque ac <br /> urna. Quam consectetur
                  </p>

                </div>

              </div>

            </div>
          </div>
        </div>

         {/* how it works */}
        <section class="work-section">

          <div class="left-content">

            <h5>HOW IT WORKS?</h5>

            <h1>
              A three line content
              will be coming
            </h1>

            <p>
              Lorem ipsum dolor sit amet consectetur. Felis amet massa
              quis eget magna nunc pellentesque ac urna. Quam
              consectetur etiam eu gravida quis elementum.
            </p>

            <button class="learn-btn1">

              Learn More

              <span class="arrow-icon">
                <i class="fa-solid fa-arrow-right"></i>
              </span>

            </button>

          </div>



          <div class="right-content">

            <div class="step-card">

              <div class="top-icon"></div>

              <h2>Step 1</h2>

              <p>
                Lorem ipsum dolor sit amet consectetur.<br />
                Sit malesuada velit nisl etiam senectus<br />
                Sit malesuada velit nisl etiam senectus
              </p>

            </div>



            <div class="step-card">

              <div class="top-icon"></div>

              <h2>Step 2</h2>

              <p>
                Lorem ipsum dolor sit amet consectetur.<br />
                Sit malesuada velit nisl etiam senectus<br />
                Sit malesuada velit nisl etiam senectus
              </p>

            </div>


            <div class="step-card">

              <div class="top-icon"></div>

              <h2>Step 3</h2>

              <p>
                Lorem ipsum dolor sit amet consectetur.<br />
                Sit malesuada velit nisl etiam senectus<br />
                Sit malesuada velit nisl etiam senectus
              </p>

            </div>



            <div class="step-card">

              <div class="top-icon"></div>

              <h2>Step 4</h2>

              <p>
                Lorem ipsum dolor sit amet consectetur.<br />
                Sit malesuada velit nisl etiam senectus<br />
                Sit malesuada velit nisl etiam senectus
              </p>

            </div>



            <div class="step-card">

              <div class="top-icon"></div>

              <h2>Step 5</h2>

              <p>
                Lorem ipsum dolor sit amet consectetur.<br />
                Sit malesuada velit nisl etiam senectus<br />
                Sit malesuada velit nisl etiam senectus
              </p>

            </div>

          </div>

        </section>

        {/* journey section */}
        <section className="journey-section">

          <div class="journey-container">


            <div class="journey-image">

              <img
                src={MakingJourneyImg}
                alt="Wheelchair"
              />

            </div>


            <div class="journey-content">

              <h2>
                Making your journey comfortable
              </h2>

              <p class="description">
                Lorem ipsum dolor sit amet consectetur. Felis amet massa quis eget magna nunc pellentesque ac urna. Quam consectetur etiam eu gravida quis elementum.
              </p>


              <div class="feature-grid">


                <div class="feature-item">

                  <div class="feature-icon"></div>

                  <div class="feature-text">

                    <h4>Heading</h4>

                    <p>
                      Lorem ipsum dolor sit amet consectetur. Sit malesuada velit nisl etiam senectus Sit malesuada velit nisl etiam senectus
                    </p>

                  </div>

                </div>


                <div class="feature-item">

                  <div class="feature-icon"></div>

                  <div class="feature-text">

                    <h4>Heading</h4>

                    <p>
                      Lorem ipsum dolor sit amet consectetur. Sit malesuada velit nisl etiam senectus Sit malesuada velit nisl etiam senectus
                    </p>

                  </div>

                </div>


                <div class="feature-item">

                  <div class="feature-icon"></div>

                  <div class="feature-text">

                    <h4>Heading</h4>

                    <p>
                      Lorem ipsum dolor sit amet consectetur. Sit malesuada velit nisl etiam senectus Sit malesuada velit nisl etiam senectus
                    </p>

                  </div>

                </div>


                <div class="feature-item">

                  <div class="feature-icon"></div>

                  <div class="feature-text">

                    <h4>Heading</h4>

                    <p>
                      Lorem ipsum dolor sit amet consectetur. Sit malesuada velit nisl etiam senectus Sit malesuada velit nisl etiam senectus
                    </p>

                  </div>

                </div>

              </div>


              <a href="#" class="learn-btn">

                <span class="btn-text">
                  Learn More
                </span>

                 <span class="arrow-icon bg-white" style={{ color: "#1111b5" }}>
                <i class="fa-solid fa-arrow-right"></i>
              </span>

              </a>

            </div>

          </div>

        </section>

        {/* carousel img */}
        <section class="steps-section">

          <div class="steps-container">


            <div class="steps-left">

              <div class="timeline-line"></div>

              <div class="step-menu">

                <div class="step-item active">
                  Step 1
                </div>

                <div class="step-item">
                  Step 2
                </div>

                <div class="step-item">
                  Step 3
                </div>

                <div class="step-item">
                  Step 4
                </div>

                <div class="step-item">
                  Step 5
                </div>

              </div>

            </div>


            <div class="steps-right">

              <h2 class="text-white">
                Heading
              </h2>

              <p class="top-description">
                Lorem ipsum dolor sit amet consectetur. Felis amet massa quis eget magna nunc pellentesque ac urna. Quam consectetur etiam eu gravida quis elementum.
              </p>

              <div class="content-box">

                <h3 class="text-white">
                  Step 1
                </h3>

                <p>
                  Lorem ipsum dolor sit amet consectetur. Felis amet massa quis eget magna nunc pellentesque ac urna. Quam consectetur etiam eu gravida quis elementum.Felis amet massa quis eget magna nunc pellentesque ac urna. Quam consectetur etiam eu gravida quis elementum.Felis amet massa quis eget magna nunc pellentesque ac urna. Quam consectetur etiam eu gravida quis elementum.
                </p>

              </div>

            </div>

          </div>

        </section>

        {/* grid images */}
        <section class="service-section">
          <div class="service-container">

            <div class="service-images">

              <div class="left-image">

                <img
                  src={GridImg1}
                  alt="Airport"
                />

              </div>

              <div class="right-images">

                <img
                  src={GridImg2}
                  alt="Helping passenger"
                />

                <img
                  src={GridImg3}
                  alt="Wheelchair support"
                />

              </div>

            </div>


            <div class="service-content">

              <h2>
                Heading comes here
              </h2>

              <p class="top-text">
                Lorem ipsum dolor sit amet consectetur. Felis amet massa quis eget magna nunc pellentesque ac urna. Quam consectetur etiam eu gravida quis elementum.
              </p>

              <div class="feature-list">

                <p>
                  Lorem ipsum dolor sit amet consectetur. Felis amet massa quis eget magna
                </p>

                <p>
                  Lorem ipsum dolor sit amet consectetur. Felis amet massa quis eget magna
                </p>

                <p>
                  Lorem ipsum dolor sit amet consectetur. Felis amet massa quis eget magna
                </p>

                <p>
                  Lorem ipsum dolor sit amet consectetur. Felis amet massa quis eget magna
                </p>

              </div>


              <a href="#" class="learn-btn">

                Learn More

                 <span class="arrow-icon bg-white" style={{ color: "#1111b5" }}>
                <i class="fa-solid fa-arrow-right"></i>
              </span>

              </a>

            </div>

          </div>
        </section>

        {/* flight wheels */}
        <div className="wheelchair-section-container ">
          <div className="wheelchair-flight-wrapper">

            <div className="wheelchair-flight-image">
              <img src={FlightWheels} alt="flight wheels" />
            </div>

            <div className="wheelchair-flight-content text-center">

              <h2 className="wheelchair-main-heading">
                Types Of Wheelchairs
              </h2>

              <p className="wheelchair-main-description">
                Lorem ipsum dolor sit amet consectetur. Felis amet massa quis eget magna nunc pellentesque ac urna.
                Quam consectetur etiam eu gravida quis elementum.
              </p>

              <div className="wheelchair-card-wrapper">

                <div className="wheelchair-single-card">
                  <div className="wheelchair-card-icon"></div>

                  <h4 className="wheelchair-card-title">
                    Heading <br />
                    Goes here
                  </h4>
                </div>

                <div className="wheelchair-single-card">
                  <div className="wheelchair-card-icon"></div>

                  <h4 className="wheelchair-card-title">
                    Heading <br />
                    Goes here
                  </h4>
                </div>

                <div className="wheelchair-single-card">
                  <div className="wheelchair-card-icon"></div>

                  <h4 className="wheelchair-card-title">
                    Heading <br />
                    Goes here
                  </h4>
                </div>

              </div>
            </div>

          </div>
        </div>

        {/* faq */}

        <section class="faq-section mt-5 mb-5">
          <div class="container">

            <h1 class="faq-title">You Might Be Wondering</h1>

            <p class="faq-subtitle">
              Lorem ipsum dolor sit amet consectetur. Felis amet massa quis
              eget magna nunc pellentesque ac urna. Quam consectetur
              etiam eu gravida quis elementum.
            </p>

            <div class="row justify-content-center">
              <div class="col-lg-8">

                <div class="accordion" id="faqAccordion">

                  <div class="qustion-main">
                    <h2 class="accordion-header">
                      <button
                        class="accordion-button"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#faq1"
                      >
                        Question 1
                      </button>
                    </h2>

                    <div
                      id="faq1"
                      class="accordion-collapse collapse show"
                      data-bs-parent="#faqAccordion"
                    >
                      <div class="accordion-body">
                        Lorem ipsum dolor sit amet consectetur. Felis amet massa quis
                        eget magna nunc pellentesque ac urna. Quam consectetur etiam
                        eu gravida quis elementum.
                      </div>
                    </div>
                  </div>


                  <div class="qustion-main">
                    <h2 class="accordion-header">
                      <button
                        class="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#faq2"
                      >
                        Question 2
                      </button>
                    </h2>

                    <div
                      id="faq2"
                      class="accordion-collapse collapse"
                      data-bs-parent="#faqAccordion"
                    >
                      <div class="accordion-body">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      </div>
                    </div>
                  </div>


                  <div class="qustion-main">
                    <h2 class="accordion-header">
                      <button
                        class="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#faq3"
                      >
                        Question 3
                      </button>
                    </h2>

                    <div
                      id="faq3"
                      class="accordion-collapse collapse"
                      data-bs-parent="#faqAccordion"
                    >
                      <div class="accordion-body">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      </div>
                    </div>
                  </div>


                  <div class="qustion-main">
                    <h2 class="accordion-header">
                      <button
                        class="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#faq4"
                      >
                        Question 4
                      </button>
                    </h2>

                    <div
                      id="faq4"
                      class="accordion-collapse collapse"
                      data-bs-parent="#faqAccordion"
                    >
                      <div class="accordion-body">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      </div>
                    </div>
                  </div>


                  <div class="qustion-main">
                    <h2 class="accordion-header">
                      <button
                        class="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#faq5"
                      >
                        Question 5
                      </button>
                    </h2>

                    <div
                      id="faq5"
                      class="accordion-collapse collapse"
                      data-bs-parent="#faqAccordion"
                    >
                      <div class="accordion-body">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </div>

          </div>
        </section>


        {/* <!-- FOOTER --> */}

        <footer class="footer">
          <div class="container">

            <div class="row">

              <div class="col-lg-3 col-md-6 mb-5">

                <img
                  src={LogoImg}
                  alt="logo"
                  class="footer-logo"
                />

                <div class="social-icons">
                  <a href="#"><i class="fab fa-facebook-f"></i></a>
                  <a href="#"><i class="fab fa-instagram"></i></a>
                  <a href="#"><i class="fab fa-x-twitter"></i></a>
                </div>

              </div>


              <div class="col-lg-3 col-md-6 mb-4">
                <h3 class="footer-heading">WHAT WE DO</h3>

                <ul class="footer-links">
                  <li><a href="#">Heading</a></li>
                  <li><a href="#">Heading</a></li>
                  <li><a href="#">Heading</a></li>
                  <li><a href="#">Heading</a></li>
                  <li><a href="#">Heading</a></li>
                  <li><a href="#">Heading</a></li>
                </ul>
              </div>


              <div class="col-lg-3 col-md-6 mb-4">
                <h3 class="footer-heading">ABOUT US</h3>

                <ul class="footer-links">
                  <li><a href="#">Heading</a></li>
                  <li><a href="#">Heading</a></li>
                  <li><a href="#">Heading</a></li>
                  <li><a href="#">Heading</a></li>
                  <li><a href="#">Heading</a></li>
                  <li><a href="#">Heading</a></li>
                </ul>
              </div>

              <div class="col-lg-3 col-md-6 mb-4">
                <h3 class="footer-heading">INSIGHTS</h3>

                <ul class="footer-links">
                  <li><a href="#">Heading</a></li>
                  <li><a href="#">Heading</a></li>
                  <li><a href="#">Heading</a></li>
                  <li><a href="#">Heading</a></li>
                  <li><a href="#">Heading</a></li>
                  <li><a href="#">Heading</a></li>
                </ul>
              </div>

            </div>


            <div class="footer-bottom  text-start ps-5">
              © DEMO AVIATION. All rights reserved.

              <a href="#">Privacy Policy</a> |
              <a href="#">Terms of Use</a> |
              <a href="#">Consent Preferences</a>
            </div>

          </div>
        </footer>
      </div>
    </>
  );
}

export default home;