import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";

const ProductCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // product slides
  const slides = [
    {
      id: 1,
      title: "iPhone 17 Pro Max",
      price: "₹1,69,999",
      image: "https://images.unsplash.com/photo-1764746250417-2cc103a45a56?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fGlwaG9uZSUyMDE3JTIwcHJvJTIwbWF4fGVufDB8fDB8fHww",
      bgColor: "#4A90E2"
    },
    {
      id: 2,
      title: "ASUS Expertbook P1",
      price: "₹55990",
      image: "data:image/jpeg;base64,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",
      bgColor: "#9B59B6"
    },
    {
      id: 3,
      title: "Apple MacBook Pro M3",
      price: "₹1,19,990",
      image: "https://www.zdnet.com/a/img/resize/f7273074a91e6b6e08d3c0280ab5014428ba2447/2023/11/06/ff2ab50d-93b8-4954-96e5-7176557f03b5/dsc02399-enhanced-nr.jpg?auto=webp&fit=crop&height=675&width=1200",
      bgColor: "#2C3E50"
    }
  ];

  // Auto-slide every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 3000);
    
    return () => clearInterval(timer);
  });

  // Go to next slide
  const nextSlide = () => {
    setCurrentSlide((current) => {
      if (current === slides.length - 1) {
        return 0; // Go back to first slide
      }
      return current + 1;
    });
  };

  // Go to previous slide
  const prevSlide = () => {
    setCurrentSlide((current) => {
      if (current === 0) {
        return slides.length - 1; // Go to last slide
      }
      return current - 1;
    });
  };

  return (
    <div style={styles.container}>
      
      {/* Main Carousel Box */}
      <div style={styles.carouselBox}>
        
        {/* Show current slide */}
        <div style={{
          ...styles.slide,
          backgroundColor: slides[currentSlide].bgColor
        }}>
          <img 
            src={slides[currentSlide].image} 
            alt={slides[currentSlide].title}
            style={styles.image}
          />
          <h2 style={styles.title}>{slides[currentSlide].title}</h2>
          <p style={styles.price}>{slides[currentSlide].price}</p>
          <Link to="/products" style={styles.button}>
                    <button style={styles.button}>Shop Now</button>
          </Link>
          
        </div>

        {/* Left Arrow Button */}
        <button onClick={prevSlide} style={styles.leftArrow}>
          ←
        </button>

        {/* Right Arrow Button */}
        <button onClick={nextSlide} style={styles.rightArrow}>
          →
        </button>

        {/* Dots at bottom */}
        <div style={styles.dotsBox}>
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => setCurrentSlide(index)}
              style={{
                ...styles.dot,
                backgroundColor: index === currentSlide ? 'white' : 'rgba(255,255,255,0.5)'
              }}
            />
          ))}
        </div>

      </div>
    </div>
  );
};

const styles = {
  container: {
    width: '100%',
    padding: '0', 
    backgroundColor: '#f5f5f5',
  },

  carouselBox: {
    position: 'relative',
    width: '100%', 
    height: '400px',
    borderRadius: '0',
    overflow: 'hidden',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
  },

  slide: {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
  },

  image: {
    width: '250px',
    height: '250px',
    objectFit: 'contain',
    marginBottom: '20px',
  },

  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    margin: '10px 0',
  },

  price: {
    fontSize: '28px',
    fontWeight: 'bold',
    margin: '10px 0',
  },

  button: {
    padding: '8px 8px',
    fontSize: '15px',
    fontWeight: 'bold',
    backgroundColor: 'white',
    color: '#222222',
    border: 'none',
    borderRadius: '25px',
    cursor: 'pointer',
    marginTop: '8px',
  },

  leftArrow: {
    position: 'absolute',
    top: '50%',
    left: '20px',
    transform: 'translateY(-50%)',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    border: 'none',
    backgroundColor: 'white',
    fontSize: '20px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },

  rightArrow: {
    position: 'absolute',
    top: '50%',
    right: '20px',
    transform: 'translateY(-50%)',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    border: 'none',
    backgroundColor: 'white',
    fontSize: '20px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },

  dotsBox: {
    position: 'absolute',
    bottom: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    gap: '10px',
  },

  dot: {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    border: 'none',
    cursor: 'pointer',
  },
};

export default ProductCarousel;
