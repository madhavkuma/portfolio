


// ===============================
// NAVBAR SCROLL EFFECT
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});


function downloadResume() {
    window.open("Resume.pdf", "_blank");
}
// ===============================
// ACTIVE LINK ON SCROLL
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.offsetHeight;

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });

});

// ===============================
// LOGO LOAD ANIMATION
// ===============================

window.addEventListener("DOMContentLoaded", () => {
  const logo = document.querySelector(".logo");

  setTimeout(() => {
    logo.classList.add("show");
  }, 200);
});

// ===============================
// HERO PROFESSIONAL LOAD EFFECT
// ===============================

window.addEventListener("DOMContentLoaded", () => {

  const elements = [
    document.querySelector(".hero-title"),
    document.querySelector(".hero-subtitle"),
    document.querySelector(".hero-description"),
    document.querySelector(".hero-buttons")
  ];

  elements.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add("show");
    }, index * 180); // smooth stagger
  });

});

function submitForm(){
  const name=document.getElementById("name").value;
  const email=document.getElementById("email").value;
  const message=document.getElementById("message").value;
  const msg=document.getElementById("msg");

  if(name===""||email===""||message===""){
    msg.style.color="red";
    msg.textContent="Please fill all fields";
    return false;
  }

  msg.style.color="lightgreen";
  msg.textContent="Message Sent Successfully!";
  return false;
}
function viewResume(){
  window.open("resume.pdf", "_blank");
}

function downloadResume(){
  const link = document.createElement("a");
  link.href = "resume.pdf";
  link.download = "Madhav_Kumar_Resume.pdf";
  link.click();
}

// ===============================
// hire me  Scroll Animation
// ===============================

    function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
}

// ===============================
// Professional About section Scroll Animation
// ===============================

const fadeElements = document.querySelectorAll(".fade-up");

const observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("show");
        }, index * 150); // soft stagger

        observer.unobserve(entry.target); // animate once only
      }
    });
  },
  {
    threshold: 0.2
  }
);

fadeElements.forEach((el) => observer.observe(el));

// Premium Education Animation

const timelineItems = document.querySelectorAll(".timeline-item");
const timeline = document.querySelector(".timeline");

function animateTimeline() {
  const triggerPoint = window.innerHeight * 0.8;

  timelineItems.forEach(item => {
    const itemTop = item.getBoundingClientRect().top;

    if (itemTop < triggerPoint) {
      item.classList.add("show");
      timeline.classList.add("animate-line");
    }
  });
}

window.addEventListener("scroll", animateTimeline);


/* =======================================
   PROJECT SECTION ANIMATION (PRO LEVEL)
======================================= */

document.addEventListener("DOMContentLoaded", () => {

  const projectCards = document.querySelectorAll(".project-card");

  const observer = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry, index) => {

        if (entry.isIntersecting) {

          // Stagger animation
          setTimeout(() => {
            entry.target.classList.add("show");
          }, index * 180);

          // Animate only once
          observer.unobserve(entry.target);
        }

      });

    },
    {
      threshold: 0.2
    }
  );

  projectCards.forEach(card => {
    observer.observe(card);
  });

});

/* =======================================
   CONTACT SLIDE ANIMATION
======================================= */

document.addEventListener("DOMContentLoaded", () => {

  const contactSection = document.querySelector("#contact");
  const left = document.querySelector(".slide-left");
  const right = document.querySelector(".slide-right");

  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {

          if (left) left.classList.add("show");

          setTimeout(() => {
            if (right) right.classList.add("show");
          }, 250);

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  if (contactSection) observer.observe(contactSection);

});


/* =======================================
   FORM MESSAGE FUNCTION
======================================= */

function submitForm() {
  const msg = document.getElementById("msg");
  msg.style.color = "#38bdf8";
  msg.textContent = "Message sent successfully!";
  return false;
}

/* =======================================
   FOOTER FADE-IN ANIMATION
======================================= */

const footer = document.querySelector(".footer");

const footerObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

if (footer) {
  footer.style.opacity = "0";
  footer.style.transform = "translateY(40px)";
  footer.style.transition = "all 0.8s cubic-bezier(0.16,1,0.3,1)";
  footerObserver.observe(footer);
}


