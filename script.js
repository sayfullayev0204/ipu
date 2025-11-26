// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn")
const nav = document.getElementById("nav")

mobileMenuBtn.addEventListener("click", () => {
  mobileMenuBtn.classList.toggle("active")
  nav.classList.toggle("active")
})

// Close mobile menu when clicking a link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenuBtn.classList.remove("active")
    nav.classList.remove("active")
  })
})

// Header scroll effect
const header = document.getElementById("header")

window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    header.classList.add("scrolled")
  } else {
    header.classList.remove("scrolled")
  }
})

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      const headerHeight = header.offsetHeight
      const targetPosition = target.offsetTop - headerHeight
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      })
    }
  })
})

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate-in")
    }
  })
}, observerOptions)

// Observe elements for animation
document
  .querySelectorAll(
    ".activity-card, .team-card, .education-card, .partner-card, .document-card, .publication-stat, .coop-stat",
  )
  .forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(20px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(el)
  })

// Add animation styles
const style = document.createElement("style")
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`
document.head.appendChild(style)

// Counter animation for statistics
const animateCounter = (element, target, duration = 2000) => {
  let start = 0
  const increment = target / (duration / 16)

  const updateCounter = () => {
    start += increment
    if (start < target) {
      element.textContent = Math.floor(start) + (element.dataset.suffix || "")
      requestAnimationFrame(updateCounter)
    } else {
      element.textContent = target + (element.dataset.suffix || "")
    }
  }

  updateCounter()
}

// Observe stat numbers for counter animation
const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !entry.target.classList.contains("counted")) {
        entry.target.classList.add("counted")
        const text = entry.target.textContent
        const number = Number.parseInt(text.replace(/\D/g, ""))
        const suffix = text.replace(/[0-9]/g, "")
        entry.target.dataset.suffix = suffix
        animateCounter(entry.target, number)
      }
    })
  },
  { threshold: 0.5 },
)

document.querySelectorAll(".stat-number, .publication-number, .coop-number").forEach((el) => {
  statObserver.observe(el)
})

// Contact Form Handling
const contactForm = document.getElementById("contactForm")

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  const name = document.getElementById("name").value
  const email = document.getElementById("email").value
  const message = document.getElementById("message").value

  // Simple form validation
  if (name && email && message) {
    // Show success message
    const btn = contactForm.querySelector("button")
    const originalText = btn.textContent
    btn.textContent = "Yuborildi! ✓"
    btn.style.background = "#10b981"

    // Reset form
    contactForm.reset()

    // Reset button after 3 seconds
    setTimeout(() => {
      btn.textContent = originalText
      btn.style.background = ""
    }, 3000)
  }
})

// Parallax effect for hero section
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const heroContent = document.querySelector(".hero-content")
  if (heroContent && scrolled < window.innerHeight) {
    heroContent.style.transform = `translateY(${scrolled * 0.3}px)`
    heroContent.style.opacity = 1 - scrolled / window.innerHeight
  }
})

// Active navigation link highlight
const sections = document.querySelectorAll("section[id]")

window.addEventListener("scroll", () => {
  const scrollY = window.pageYOffset

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight
    const sectionTop = section.offsetTop - 100
    const sectionId = section.getAttribute("id")
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`)

    if (navLink) {
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLink.style.color = "#4a87fe"
        navLink.style.background = "rgba(74, 135, 254, 0.1)"
      } else {
        navLink.style.color = ""
        navLink.style.background = ""
      }
    }
  })
})

// Initialize page
document.addEventListener("DOMContentLoaded", () => {
  // Add loaded class to body for initial animations
  document.body.classList.add("loaded")
})
