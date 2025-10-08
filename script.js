// script.js

// === Dynamic Banner Text and Image Control Logic (Translated to Arabic) ===
const heroHeading = document.getElementById('hero-heading');
const heroDescription = document.getElementById('hero-description');
const slides = document.querySelectorAll('.hero-slider .slide'); // Get all 7 slides

// Initialize the index of the next slide to display.
// Starting at 0 ensures the first slide (20s duration) is shown immediately.
let currentSlideIndex = 0; 
let slideTimeout;

// 1. Define content and DURATION for all 7 slides (مترجمة للعربية)
const slideContent = [
    // الشريحة 1: جميع الأعمال (20 ثانية) - الفهرس 0. هذه تظهر أولاً.
    { 
        heading: "إصلاح المنزل", 
        description: "نحن نصلح، نبني، ونجعلها قوية من جديد<br>كهربائي • سباك • تركيب بلاط • هدم • بناء • ديكورات جبس",
        duration: 20000 // 20 ثانية
    }, 
    // الشريحة 2: أعمال الكهرباء (5 ثواني) - الفهرس 1
    { 
        heading: "أعمال الكهرباء", 
        description: "تأسيسات كهربائية كاملة، تمديدات، صيانة وإصلاح.",
        duration: 5000 // 5 ثواني
    },
    // الشريحة 3: سباك (5 ثواني) - الفهرس 2
    { 
        heading: "سباك", 
        description: "إصلاح التسريبات، شبكات الأنابيب، أنظمة المياه، وتنظيف.",
        duration: 5000
    }, 
    // الشريحة 4: تركيب البلاط (5 ثواني) - الفهرس 3
    { 
        heading: "تركيب البلاط", 
        description: "تبليط الأرضيات والجدران، تصميم وتشطيب.",
        duration: 5000
    }, 
    // الشريحة 5: الهدم (5 ثواني) - الفهرس 4
    { 
        heading: "الهدم وإعادة البناء", 
        description: "إزالة آمنة وفعالة للهياكل والمواد.",
        duration: 5000
    }, 
    // الشريحة 6: ديكورات الجبس (5 ثواني) - الفهرس 5
    { 
        heading: "ديكورات الجبس", 
        description: "تصاميم سقف وجدران عصرية وكلاسيكية.",
        duration: 5000
    }, 
    // الشريحة 7: أعمال البناء (5 ثواني) - الفهرس 6
    { 
        heading: "أعمال البناء", 
        description: "مشاريع بناء جديدة، إضافات، وإصلاحات هيكلية.",
        duration: 5000
    }
];

// 7. Define the main function to display the next slide
function showNextSlide() {
    // Clear the existing timeout before setting a new one
    clearTimeout(slideTimeout);

    // Calculate the index of the slide to show, ensuring it wraps around (0, 1, 2, ..., 6, 0, ...)
    const slideToShowIndex = currentSlideIndex % slides.length; 
    const content = slideContent[slideToShowIndex];
    const nextDuration = content.duration;

    // Update text
    heroHeading.innerHTML = content.heading;
    heroDescription.innerHTML = content.description;

    // Update slides
    slides.forEach((slide, index) => {
        // Set opacity to 1 for the current slide, and 0 for others
        slide.style.opacity = (index === slideToShowIndex) ? 1 : 0;
        // Set z-index to bring the current slide to the front
        slide.style.zIndex = (index === slideToShowIndex) ? 1 : 0;
    });

    // Set timeout for the next slide transition, using the current slide's duration
    slideTimeout = setTimeout(showNextSlide, nextDuration);
    
    // Increment the index for the next call
    currentSlideIndex++; 
}

// 8. Start the slide show immediately.
// We explicitly set the index to 0 right before starting to guarantee the 20-second slide is first.
currentSlideIndex = 0; 
showNextSlide();


// === WhatsApp Contact Form Logic (Translated to Arabic) ===
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  
  // 1. Get form data
  const name = this.elements['name'].value;
  const phone = this.elements['phone'].value;
  const service = this.elements['service'].options[this.elements['service'].selectedIndex].text;
  const message = this.elements['message'].value;

  // 2. Define your WhatsApp number (FIXED)
  const whatsappNumber = '966558159349'; 

  // 3. Construct the pre-filled message text in Arabic
  const text = `*طلب خدمة جديد - موقع إصلاح المنزل حائل*\\r\\n---------------------------------------\\r\\n*الاسم*: ${name}\\r\\n*الهاتف/واتساب*: ${phone}\\r\\n*الخدمة المطلوبة*: ${service}\\r\\n*الرسالة*: ${message}\\r\\n---------------------------------------\\r\\nالرجاء التواصل مع العميل في أقرب وقت ممكن.`;

  // 4. Encode the text for the URL
  const encodedText = encodeURIComponent(text);

  // 5. Construct the final WhatsApp link (using the wa.me shortcut)
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

  // 6. Open the link in a new tab/window
  window.open(whatsappURL, '_blank');

  // Optional: Reset the form and show a success message in Arabic
  this.reset();
  const formMessage = document.createElement('p');
  formMessage.textContent = 'شكراً! تم إرسال طلبك عبر واتساب.';
  formMessage.style.color = '#0056b3';
  formMessage.style.marginTop = '15px';
  this.parentNode.appendChild(formMessage);
  
  // Remove the message after a few seconds
  setTimeout(() => {
    formMessage.remove();
  }, 5000);
});
