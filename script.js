// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
  // Navigation buttons
  const designersBtn = document.querySelector('.text-wrapper-2');
  const blogsBtn = document.querySelector('.text-wrapper-3');
  const eventsBtn = document.querySelector('.text-wrapper-4');
  const collabBtn = document.querySelector('.text-wrapper-5');
  const getInTouchBtn = document.querySelector('.text-wrapper-6');
  
  // Main CTA buttons
  const learnMoreBtn = document.querySelector('.text-wrapper-8');
  const exploreButtons = document.querySelectorAll('.text-wrapper-10');
  
  // Email input
  const emailInput = document.querySelector('.overlap-9');
  
  // Navigation handlers
  if (designersBtn) {
    designersBtn.addEventListener('click', function() {
      showNotification('Designers section coming soon!');
      scrollToSection('.group-13');
    });
  }
  
  if (blogsBtn) {
    blogsBtn.addEventListener('click', function() {
      showNotification('Blog section coming soon!');
      scrollToSection('.group-23');
    });
  }
  
  if (eventsBtn) {
    eventsBtn.addEventListener('click', function() {
      showNotification('Events section coming soon!');
      scrollToSection('.group-8');
    });
  }
  
  if (collabBtn) {
    collabBtn.addEventListener('click', function() {
      showNotification('Collaboration opportunities coming soon!');
      scrollToSection('.overlap-8');
    });
  }
  
  if (getInTouchBtn) {
    getInTouchBtn.addEventListener('click', function() {
      scrollToSection('.overlap-8');
      showNotification('Contact us below!');
    });
  }
  
  // Main learn more button
  if (learnMoreBtn) {
    learnMoreBtn.addEventListener('click', function() {
      scrollToSection('.group-wrapper');
      showNotification('Discover our values!');
    });
  }
  
  // Explore buttons
  exploreButtons.forEach(function(btn, index) {
    btn.addEventListener('click', function() {
      const sections = ['Independence', 'Uniqueness', 'Quality', 'Sustainability', 'Independent Designers', 'Exclusivity', 'High Quality', 'Eco-Friendly'];
      const sectionName = sections[index] || 'this section';
      showNotification(`Exploring ${sectionName}...`);
      
      // Add visual feedback
      btn.style.transform = 'scale(0.95)';
      setTimeout(() => {
        btn.style.transform = 'scale(1)';
      }, 150);
    });
  });
  
  // Email input functionality
  if (emailInput) {
    emailInput.addEventListener('click', function() {
      const input = document.createElement('input');
      input.type = 'email';
      input.placeholder = 'Enter your email address';
      input.style.cssText = `
        width: 100%;
        height: 100%;
        border: none;
        background: transparent;
        font-family: "Quattrocento", Helvetica;
        font-size: 16px;
        color: #4c4c4c;
        padding: 18px 39px;
        outline: none;
      `;
      
      emailInput.innerHTML = '';
      emailInput.appendChild(input);
      input.focus();
      
      input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
          handleEmailSubmit(input.value);
        }
      });
      
      input.addEventListener('blur', function() {
        if (!input.value) {
          emailInput.innerHTML = '<div class="text-wrapper-24">Enter you email_</div>';
        }
      });
    });
  }
  
  // Social media icons are now handled by HTML links directly
  
  // Add hover effects to all clickable elements
  addHoverEffects();
});

// Utility functions
function scrollToSection(selector) {
  const element = document.querySelector(selector);
  if (element) {
    element.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  }
}

function showNotification(message) {
  // Remove existing notification
  const existing = document.querySelector('.notification');
  if (existing) {
    existing.remove();
  }
  
  // Create notification
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #ff5f02;
    color: white;
    padding: 15px 25px;
    border-radius: 10px;
    font-family: "Quattrocento", Helvetica;
    font-size: 14px;
    font-weight: 700;
    z-index: 1000;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    transform: translateX(100%);
    transition: transform 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 10);
  
  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.remove();
      }
    }, 300);
  }, 3000);
}

function handleEmailSubmit(email) {
  if (email && isValidEmail(email)) {
    showNotification('Thank you for subscribing!');
    // Here you would typically send the email to your backend
    console.log('Email submitted:', email);
  } else {
    showNotification('Please enter a valid email address');
  }
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function addHoverEffects() {
  // Navigation buttons
  const navButtons = document.querySelectorAll('.overlap-group, .rectangle-3');
  navButtons.forEach(function(btn) {
    btn.style.cursor = 'pointer';
    btn.style.transition = 'transform 0.2s ease, box-shadow 0.2s ease';
    
    btn.addEventListener('mouseenter', function() {
      btn.style.transform = 'translateY(-2px)';
      btn.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
    });
    
    btn.addEventListener('mouseleave', function() {
      btn.style.transform = 'translateY(0)';
      btn.style.boxShadow = 'none';
    });
  });
  
  // Feature cards
  const featureCards = document.querySelectorAll('.group-wrapper, .overlap-4, .overlap-5, .overlap-6');
  featureCards.forEach(function(card) {
    card.style.cursor = 'pointer';
    card.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
    
    card.addEventListener('mouseenter', function() {
      card.style.transform = 'translateY(-5px) scale(1.02)';
      card.style.boxShadow = '0 8px 25px rgba(0,0,0,0.3)';
    });
    
    card.addEventListener('mouseleave', function() {
      card.style.transform = 'translateY(0) scale(1)';
      card.style.boxShadow = 'none';
    });
  });
  
  // Explore buttons
  const exploreButtons = document.querySelectorAll('.group-6, .group-15');
  exploreButtons.forEach(function(btn) {
    btn.style.cursor = 'pointer';
    btn.style.transition = 'transform 0.2s ease';
    
    btn.addEventListener('mouseenter', function() {
      btn.style.transform = 'scale(1.1)';
    });
    
    btn.addEventListener('mouseleave', function() {
      btn.style.transform = 'scale(1)';
    });
  });
  
  // Main CTA button
  const mainCTA = document.querySelector('.overlap-group-2');
  if (mainCTA) {
    mainCTA.style.cursor = 'pointer';
    mainCTA.style.transition = 'transform 0.2s ease, background-color 0.2s ease';
    
    mainCTA.addEventListener('mouseenter', function() {
      mainCTA.style.transform = 'scale(1.05)';
      mainCTA.style.backgroundColor = '#ffffff';
    });
    
    mainCTA.addEventListener('mouseleave', function() {
      mainCTA.style.transform = 'scale(1)';
      mainCTA.style.backgroundColor = '#f9f9f9';
    });
  }
  
  // Email input hover effect
  const emailInput = document.querySelector('.overlap-9');
  if (emailInput) {
    emailInput.style.cursor = 'text';
    emailInput.style.transition = 'background-color 0.2s ease, transform 0.2s ease';
    
    emailInput.addEventListener('mouseenter', function() {
      emailInput.style.backgroundColor = '#e9e9e9';
      emailInput.style.transform = 'scale(1.02)';
    });
    
    emailInput.addEventListener('mouseleave', function() {
      emailInput.style.backgroundColor = '#d9d9d9';
      emailInput.style.transform = 'scale(1)';
    });
  }
}

// Add smooth scrolling for the entire page
document.documentElement.style.scrollBehavior = 'smooth';

// Add loading animation
window.addEventListener('load', function() {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
});
