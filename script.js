// E.Studio - Premium Beauty Studio & Bridal Makeup Salon
// Interactive Vanilla JavaScript Engine

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // --- STICKY & BLUR NAVIGATION HEADER ---
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('bg-white/85', 'backdrop-blur-md', 'border-b', 'border-[#F2DCE6]/60', 'py-4', 'shadow-sm');
      header.classList.remove('bg-transparent', 'py-6');
    } else {
      header.classList.remove('bg-white/85', 'backdrop-blur-md', 'border-b', 'border-[#F2DCE6]/60', 'py-4', 'shadow-sm');
      header.classList.add('bg-transparent', 'py-6');
    }
  });

  // --- MOBILE NAVIGATION DRAWER ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenuDrawer = document.getElementById('mobile-menu-drawer');
  const mobileMenuClose = document.getElementById('mobile-menu-close');
  const mobileMenuLinks = document.querySelectorAll('.mobile-nav-link');

  function toggleMobileMenu() {
    const isOpen = mobileMenuDrawer.classList.contains('translate-x-0');
    if (isOpen) {
      mobileMenuDrawer.classList.remove('translate-x-0');
      mobileMenuDrawer.classList.add('translate-x-full');
      document.body.classList.remove('overflow-hidden');
    } else {
      mobileMenuDrawer.classList.remove('translate-x-full');
      mobileMenuDrawer.classList.add('translate-x-0');
      document.body.classList.add('overflow-hidden');
    }
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', toggleMobileMenu);
  if (mobileMenuClose) mobileMenuClose.addEventListener('click', toggleMobileMenu);
  mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenuDrawer.classList.remove('translate-x-0');
      mobileMenuDrawer.classList.add('translate-x-full');
      document.body.classList.remove('overflow-hidden');
    });
  });

  // --- SCROLL REVEAL EFFECT ---
  const revealElements = document.querySelectorAll('.reveal-element');
  const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;
    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < triggerBottom) {
        el.classList.add('active');
      }
    });
  };
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Trigger initially for elements already visible

  // --- BACK TO TOP BUTTON ---
  const backToTopBtn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      backToTopBtn.classList.add('opacity-100', 'translate-y-0');
      backToTopBtn.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
    } else {
      backToTopBtn.classList.remove('opacity-100', 'translate-y-0');
      backToTopBtn.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
    }
  });

  // --- TESTIMONIALS SLIDER ---
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  const dotContainer = document.getElementById('testimonial-dots');
  let currentSlide = 0;

  if (testimonialCards.length > 0) {
    // Generate navigation dots
    testimonialCards.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.className = `w-2.5 h-2.5 rounded-full transition-all duration-300 ${
        index === 0 ? 'bg-[#D85E8C] w-6' : 'bg-[#F2DCE6] hover:bg-[#D85E8C]/50'
      }`;
      dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
      dot.addEventListener('click', () => goToSlide(index));
      dotContainer.appendChild(dot);
    });

    const dots = dotContainer.querySelectorAll('button');

    function goToSlide(index) {
      currentSlide = index;
      testimonialCards.forEach((card, i) => {
        card.style.transform = `translateX(-${index * 100}%)`;
        card.style.opacity = i === index ? '1' : '0';
      });
      dots.forEach((dot, i) => {
        if (i === index) {
          dot.className = 'w-2.5 h-2.5 rounded-full transition-all duration-300 bg-[#D85E8C] w-6';
        } else {
          dot.className = 'w-2.5 h-2.5 rounded-full transition-all duration-300 bg-[#F2DCE6] hover:bg-[#D85E8C]/50';
        }
      });
    }

    // Auto-advance testimonials
    let autoPlayInterval = setInterval(() => {
      let nextIndex = (currentSlide + 1) % testimonialCards.length;
      goToSlide(nextIndex);
    }, 6000);

    // Pause auto-advance on hover/click
    const testimonialsSection = document.getElementById('testimonials');
    if (testimonialsSection) {
      testimonialsSection.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
      testimonialsSection.addEventListener('mouseleave', () => {
        clearInterval(autoPlayInterval);
        autoPlayInterval = setInterval(() => {
          let nextIndex = (currentSlide + 1) % testimonialCards.length;
          goToSlide(nextIndex);
        }, 6000);
      });
    }
  }

  // --- PREMIUM SERVICE MODAL SYSTEM ---
  const servicesData = {
    'bridal-makeup': {
      title: 'Bridal Makeup Experience',
      tag: 'Our Masterpiece Signature',
      price: 'Customized Premium Packages',
      description: 'The definitive bridal experience tailored for the modern Pakistani bride. We blend tradition with contemporary luxury to render a flawless, high-definition finish that endures beautifully under camera flashes, stage lighting, and emotional milestones.',
      benefits: [
        'Exclusive premium pre-makeup hydration and skin prep',
        'Complimentary face-mapping and lash customization',
        'Use of luxury international products (Chanel, Dior, Estée Lauder, NARS)',
        'Includes dupatta setting, jewelry placement, and premium hair styling',
        'Dedicated luxury bridal suite for privacy and absolute comfort'
      ],
      whatsappMsg: 'Hello E.Studio, I would like to inquire about booking a Bridal Makeup package.'
    },
    'hd-makeup': {
      title: 'High-Definition (HD) Makeup',
      tag: 'Flawless Camera Precision',
      price: 'Premium Quality Results',
      description: 'Designed specifically for professional photography, videos, and close-up elegance. Our HD makeup technique utilizes micro-fine light-diffusing products that mimic the natural skin texture while airbrushing away any blemishes and evening out the skin tone perfectly.',
      benefits: [
        'Micro-fine photography-ready product selection',
        'Custom oil-control and light reflection techniques',
        '12-Hour smudge-proof and humidity-resistant formula',
        'Personalized undertone matching by our specialists',
        'Flawless blending for neck, collarbone, and shoulders'
      ],
      whatsappMsg: 'Hello E.Studio, I would like to book an appointment for HD Makeup.'
    },
    'party-makeup': {
      title: 'Party & Celebration Makeup',
      tag: 'Chic Event Elegance',
      price: 'Stunning Event Looks',
      description: 'Make a premium statement at any event, dinner, or festive gathering. Whether you prefer a bold, glamorous look with shimmering highlights, or a soft, minimal, and dewy finish, we sculpt a look that complements your attire and personality.',
      benefits: [
        'Perfect for Mehndi, Barat guests, dinners, and events',
        'Includes premium strip eyelashes and contouring',
        'Express premium hairstyling recommendations',
        'Product choices matching the theme of your event',
        'Fast and structured 1-hour session'
      ],
      whatsappMsg: 'Hello E.Studio, I want to book a Party Makeup appointment.'
    },
    'hair-styling': {
      title: 'Luxury Hair Styling',
      tag: 'Sculpted Crowns',
      price: 'Bespoke Hairstyling',
      description: 'Your hair is your crowning glory. From classical Pakistani bridal buns to modern Hollywood waves, sophisticated messy braids, and sleek editorial ponytails, we style your hair to hold its shape perfectly through hours of movement.',
      benefits: [
        'Expert heat protection serum applications',
        'Custom hair volume boosting with safe high-end texturizers',
        ' dupatta & bridal veil setting ready with secure pins',
        'Accessory placement (pearls, fresh flowers, or custom crowns)',
        'Personalized consultations based on face shape'
      ],
      whatsappMsg: 'Hello E.Studio, I would like to get details about Hair Styling services.'
    },
    'hair-treatments': {
      title: 'Rejuvenating Hair Treatments',
      tag: 'Nourishment & Restoration',
      price: 'Healthy Hair Therapy',
      description: 'Revitalize dry, frizzy, or color-damaged hair with our state-of-the-art restorative procedures. We offer keratin therapy, intensive protein structural masks, hydration infusions, and organic scalp scaling that return natural gloss, bounce, and strength.',
      benefits: [
        'Full hair fiber analysis before treatment starts',
        'Premium salon-grade infusions with vitamins and keratin',
        'Frizz-reduction and long-lasting absolute smoothness',
        'Relaxing post-treatment steam therapy',
        'Includes professional advice on post-salon hair routines'
      ],
      whatsappMsg: 'Hello E.Studio, I am interested in booking a Restorative Hair Treatment.'
    },
    'facials': {
      title: 'Advanced Luxury Facials',
      tag: 'Radiance & Cellular Healing',
      price: 'Premium Skincare Therapy',
      description: 'Unveil glowing, baby-soft skin with our targeted facials. E.Studio integrates premium dermal technology with pure botanical infusions, offering deep exfoliation, hydration boosts, brightening elements, and calming herbal extracts.',
      benefits: [
        'Skin analysis to determine exact treatment parameters',
        'High-end gold, organic fruit, or hydraulic moisture facials',
        'Soothes skin, extracts blackheads, and tightens pores',
        'Scented aromatherapy and relaxing head/shoulder massage',
        'Instant dewy radiance that serves as an excellent makeup base'
      ],
      whatsappMsg: 'Hello E.Studio, I want to book a Luxury Glow Facial session.'
    },
    'skin-care': {
      title: 'Targeted Skincare & Hydration',
      tag: 'Essential Skin Wellness',
      price: 'Custom Dermatological Care',
      description: 'The foundation of true beauty is healthy skin. Our customized skincare programs treat dehydration, hyperpigmentation, uneven tone, and fatigue using clinical-grade active ingredients in a soothing luxury salon setting.',
      benefits: [
        'Dermatologist-aligned product selection',
        'Intense hyaluronic acid and Vitamin C hydration booster',
        'Helps minimize premature aging and restores collagen',
        'Safe for sensitive, acne-prone, or irritated skin types',
        'Rejuvenates dull complexion into radiant energy'
      ],
      whatsappMsg: 'Hello E.Studio, I would like to schedule a Skincare Consultation & Treatment.'
    },
    'waxing': {
      title: 'Hygienic Organic Waxing',
      tag: 'Silk Smooth Skin',
      price: 'Gentle Wax Services',
      description: 'Experience premium, gentle hair removal in our sanitized private suites. We use premium low-temperature organic wax infused with soothing aloe vera, minimize discomfort, protect sensitive skin, and provide long-lasting satin smoothness.',
      benefits: [
        'Strict single-use spatulas and disposable sheets',
        'Aloe vera and rose-water post-treatment hydration oils',
        'Low heat prevents burning and red skin irritations',
        'Suitable for full face, arms, legs, and body contours',
        'Slows future hair growth for longer silk duration'
      ],
      whatsappMsg: 'Hello E.Studio, I want to book a Hygienic Waxing appointment.'
    },
    'manicure-pedicure': {
      title: 'Premium Manicure & Pedicure Spa',
      tag: 'Restorative Extremity Care',
      price: 'Deluxe Foot & Hand Therapy',
      description: 'A luxurious treats for your hands and feet. Enjoy premium milk and honey scrubs, mineral clay masques, precision nail shaping, cuticle nourishment, and a deeply relaxing hot oil reflex massage, finished with high-shine lacquer.',
      benefits: [
        'Thoroughly sterilized clinical-grade tools',
        'Soothes tired feet and dry hands with organic warm-water oils',
        'Deep moisturizing massage for improved circulation',
        'Premium toxic-free nail gel or classic polish options',
        'Ultimate pampering session with relaxing lavender notes'
      ],
      whatsappMsg: 'Hello E.Studio, I want to book a Premium Mani-Pedi Spa session.'
    },
    'beauty-consultation': {
      title: 'Personalized Beauty Consultation',
      tag: 'Unlock Your Perfect Blueprint',
      price: 'Complimentary with Services',
      description: 'Unsure which treatments or makeup styles fit you? Meet one-on-one with our studio director to evaluate your facial contours, skin health, hair condition, and design a customized bridal, daily, or skincare package tailored to your exact desires.',
      benefits: [
        'Detailed analysis of skin tones and structural profiles',
        'Step-by-step guidance on makeup selection and shades',
        'Timeline scheduling for pre-bridal glowing treatments',
        'No commitment required—discover what suits your look',
        'Detailed take-home guide on skin preparation'
      ],
      whatsappMsg: 'Hello E.Studio, I want to book a Personalized Beauty Consultation.'
    }
  };

  const serviceModal = document.getElementById('service-modal');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalTag = document.getElementById('modal-tag');
  const modalPrice = document.getElementById('modal-price');
  const modalDesc = document.getElementById('modal-desc');
  const modalBenefits = document.getElementById('modal-benefits');
  const modalBookBtn = document.getElementById('modal-book-btn');

  // Open Modal function
  function openServiceModal(serviceKey) {
    const data = servicesData[serviceKey];
    if (!data) return;

    modalTitle.textContent = data.title;
    modalTag.textContent = data.tag;
    modalPrice.textContent = data.price;
    modalDesc.textContent = data.description;

    // Clear and build benefits list
    modalBenefits.innerHTML = '';
    data.benefits.forEach(benefit => {
      const li = document.createElement('li');
      li.className = 'flex items-start text-[#6F6F6F] text-sm gap-2';
      li.innerHTML = `
        <span class="flex-shrink-0 w-5 h-5 rounded-full bg-[#F9DCE8] text-[#D85E8C] flex items-center justify-center mt-0.5">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path>
          </svg>
        </span>
        <span>${benefit}</span>
      `;
      modalBenefits.appendChild(li);
    });

    // Update WhatsApp link
    const encodedMsg = encodeURIComponent(data.whatsappMsg);
    modalBookBtn.setAttribute('href', `https://wa.me/923435279944?text=${encodedMsg}`);

    // Show modal
    serviceModal.classList.remove('hidden');
    // Force reflow
    void serviceModal.offsetWidth;
    serviceModal.classList.add('active');
    document.body.classList.add('overflow-hidden');
  }

  // Close Modal function
  function closeServiceModal() {
    serviceModal.classList.remove('active');
    setTimeout(() => {
      serviceModal.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    }, 300);
  }

  // Bind service click events
  const serviceCards = document.querySelectorAll('.service-card-trigger');
  serviceCards.forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const serviceKey = card.getAttribute('data-service');
      if (serviceKey) {
        openServiceModal(serviceKey);
      }
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeServiceModal);
  if (serviceModal) {
    serviceModal.addEventListener('click', (e) => {
      if (e.target === serviceModal) {
        closeServiceModal();
      }
    });
  }

  // --- INTERACTIVE CONTACT FORM ---
  const contactForm = document.getElementById('contact-form');
  const formSuccessNotification = document.getElementById('form-success-notification');
  const notificationClose = document.getElementById('notification-close');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Gather input values
      const name = document.getElementById('form-name').value;
      const phone = document.getElementById('form-phone').value;
      const service = document.getElementById('form-service').value;
      const date = document.getElementById('form-date').value;
      const message = document.getElementById('form-message').value;

      // Construct customized WhatsApp booking message
      const whatsappText = `Hello E.Studio, I would like to book an appointment with the following details:
- Name: ${name}
- Phone: ${phone}
- Service: ${service}
- Date: ${date}
- Message/Note: ${message}`;

      const finalWhatsappUrl = `https://wa.me/923435279944?text=${encodeURIComponent(whatsappText)}`;

      // Show the beautiful success notification card
      if (formSuccessNotification) {
        formSuccessNotification.classList.remove('hidden', 'translate-y-4', 'opacity-0');
        formSuccessNotification.classList.add('translate-y-0', 'opacity-100');
        
        // Auto fade out notification after 10 seconds
        setTimeout(() => {
          formSuccessNotification.classList.add('opacity-0', 'translate-y-4');
          setTimeout(() => {
            formSuccessNotification.classList.add('hidden');
          }, 400);
        }, 10000);
      }

      // Reset form
      contactForm.reset();

      // Redirect user to WhatsApp with the details filled in!
      setTimeout(() => {
        window.open(finalWhatsappUrl, '_blank');
      }, 1500);
    });
  }

  if (notificationClose) {
    notificationClose.addEventListener('click', () => {
      formSuccessNotification.classList.add('opacity-0', 'translate-y-4');
      setTimeout(() => {
        formSuccessNotification.classList.add('hidden');
      }, 400);
    });
  }

  // Handle CTA buttons inside the hero & elsewhere that link to the service form or directly open WhatsApp
  const bookNowCTAs = document.querySelectorAll('.scroll-to-booking');
  bookNowCTAs.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const contactSec = document.getElementById('contact');
      if (contactSec) {
        contactSec.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});
