'use client'

import { useEffect } from 'react'

export function ImperialClientScripts() {
  useEffect(() => {
    // Mobile menu toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle')
    const navLinks = document.getElementById('navLinks')
    
    const toggleMenu = () => {
      navLinks?.classList.toggle('active')
    }
    
    mobileMenuToggle?.addEventListener('click', toggleMenu)
    
    // Close mobile menu when a link is clicked
    const links = navLinks?.querySelectorAll('a')
    links?.forEach(link => {
      link.addEventListener('click', () => {
        navLinks?.classList.remove('active')
      })
    })
    
    // Header scroll effect
    const header = document.getElementById('header')
    const handleScroll = () => {
      if (window.scrollY > 50) {
        header?.classList.add('scrolled')
      } else {
        header?.classList.remove('scrolled')
      }
    }
    
    window.addEventListener('scroll', handleScroll)
    
    // FAQ accordion
    const faqItems = document.querySelectorAll('.faq-item')
    faqItems.forEach(item => {
      const question = item.querySelector('.faq-question')
      question?.addEventListener('click', () => {
        // Close all other items
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active')
          }
        })
        // Toggle current item
        item.classList.toggle('active')
      })
    })
    
    // Form submission handler (placeholder - replace with actual backend)
    const contactForm = document.querySelector('.contact-form')
    contactForm?.addEventListener('submit', (e) => {
      e.preventDefault()
      alert('Thank you for your interest! This is a demo form. In production, this would submit to your backend or email service.')
      // In production, you would send this to your backend:
      // const formData = new FormData(e.target as HTMLFormElement)
      // fetch('/api/contact', { method: 'POST', body: formData })
    })
    
    // Cleanup
    return () => {
      mobileMenuToggle?.removeEventListener('click', toggleMenu)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])
  
  return null
}
