import styled from "styled-components";
import avatarImage from "../assets/avatarImage.jpg";
export default function Testimonials() {
  return (
    <Section id="testimonials">
      <div className="title">
        <h2>Happy Customers</h2>
      </div>
      <div className="testimonials">
        <div className="testimonial">
          <p>
          I had a fantastic experience and would highly recommend this website to anyone looking to plan their next adventure. Thank you for making my trip unforgettable! 
          </p>
          <div className="info">
            
            <div className="details">
              <h4>Nandhini</h4>
              <span>Fresher-Full stack devloper</span>
            </div>
          </div>
        </div>
        <div className="testimonial">
          <p>
          The website was incredibly user-friendly, making it easy to search for and compare different destinations.
          </p>
          <div className="info">
            
            <div className="details">
              <h4>Hema Priya</h4>
              <span>Software Developer</span>
            </div>
          </div>
        </div>
        <div className="testimonial">
          <p>
          I recently booked my vacation through this website and I found detailed information about each location, including attractions, accommodations, and local tips, which helped me plan the perfect itinerary.
          </p>
          <div className="info">
            
            <div className="details">
              <h4>Sachin</h4>
              <span>Assistant Professor</span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

const Section = styled.section`
  margin: 5rem 0;
  .title {
    text-align: center;
    margin-bottom: 2rem;
  }
  .testimonials {
    display: flex;
    justify-content: center;
    margin: 0 2rem;
    gap: 2rem;
    .testimonial {
      background-color: aliceblue;
      padding: 2rem;
      border-radius: 0.5rem;
      box-shadow: rgba(100, 100, 111, 0.2) 0px 7px 29px 0px;
      transition: 0.3s ease-in-out;
      &:hover {
        transform: translateX(0.4rem) translateY(-1rem);
        box-shadow: rgba(0, 0, 0, 0.35) 0px 5px 15px;
      }
      .info {
        display: flex;
        justify-content: center;
        gap: 1rem;
        align-items: center;
        margin-top: 1rem;
        img {
          border-radius: 3rem;
          height: 3rem;
        }
        .details {
          span {
            font-size: 0.9rem;
          }
        }
      }
    }
  }
  @media screen and (min-width: 280px) and (max-width: 768px) {
    .testimonials {
      flex-direction: column;
      margin: 0;
      .testimonial {
        justify-content: center;
        .info {
          flex-direction: column;
          justify-content: center;
        }
      }
    }
  }
`;
