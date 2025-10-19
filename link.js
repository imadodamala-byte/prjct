/**
 * File: site-components.js
 * Description: Generates and injects reusable HTML components like the navbar and footer
 *              into placeholder elements on any page that includes this script.
 */

// Wait for the entire HTML document to be loaded and parsed before running the script.
document.addEventListener("DOMContentLoaded", function() {

    // --------------------------------------------------------------------------------
    // 1. DEFINE THE HTML CONTENT FOR THE NAVIGATION BAR AND FOOTER
    //    Using backticks (`) allows for multi-line strings, making the HTML readable.
    // --------------------------------------------------------------------------------

    // HTML for the main navigation bar.
    // To add a new link, just add a new `<a>` tag here.
    const navbarHTML = `
        <nav class="navbar">
            <div class="left-side">
                <div class="logo-container">
                    <!-- Make sure the path to the logo is correct from any page depth -->
                    <img src="PICTURES/logo+.png" alt="IMADUNION Logo">
                </div>
            </div>
            <!-- Hamburger Icon for Mobile -->
            <div class="menu-toggle">&#9776;</div>
            
            <div class="rightside">
                <a class="home" href="home.html">Home</a>
                <a class="aboutus" href="about-us.html">About Us</a>
                <a class="news-events" href="news&event.html">News & Events</a>
                <a class="achievements" href="achievements.html">Achievements</a>
                <a class="contactus" href="contact-us.html">Contact Us</a>
            </div>
        </nav>
    `;

    // HTML for the site footer.
    // To update a social media link, just change the href="#" here.
    const footerHTML = `
        <div class="footer-content">
          <!-- Section 1: Logo and About -->
          <div class="footer-section">
            <img src="PICTURES/logo+.png" alt="Footer Logo" class="footer-logo">
            <p class="footer-text">
              Brief description of IMADUNION or a mission statement can go here.
            </p>
          </div>

          <!-- Section 2: Quick Links -->
          <div class="footer-section">
            <h4 class="footer-title">Quick Links</h4>
            <ul class="footer-links">
              <li><a href="about-us.html">About Us</a></li>
              <li><a href="news&event.html">News & Events</a></li>
              <li><a href="achievements.html">Achievements</a></li>
              <li><a href="contact-us.html">Contact Us</a></li>
            </ul>
          </div>

          <!-- Section 3: Social Media -->
         <div class="footer-section">
            <h4 class="footer-title">Our Social Media</h4>
            <ul class="footer-social">
              <li><a href="https://www.instagram.com/imad_odamala?utm_source=ig_web_button_share_sheet&igsh=MTNleG5wNmIwanIzZQ==" aria-label="Instagram"><i class="fa-brands fa-instagram"></i> Instagram</a></li>
              <li><a href="link" aria-label="Facebook"><i class="fa-brands fa-facebook"></i> Facebook</a></li>
              <li><a href="link" aria-label="Whatsapp"><i class="fa-brands fa-whatsapp"></i> Whatsapp</a></li>
            </ul>
          </div>
        </div>

        <!-- Bottom Bar -->
        <div class="footer-bottom">
          <p>&copy; 2025 IMADUNION. All rights reserved.</p>
        </div>
    `;

    // --------------------------------------------------------------------------------
    // 2. FIND THE PLACEHOLDER ELEMENTS ON THE PAGE
    //    We will use unique IDs for this.
    // --------------------------------------------------------------------------------

    const navbarPlaceholder = document.getElementById('navbar-placeholder');
    const footerPlaceholder = document.getElementById('footer-placeholder');

    // --------------------------------------------------------------------------------
    // 3. INJECT THE HTML INTO THE PLACEHOLDERS
    //    This check ensures we don't get errors if a placeholder is missing on a page.
    // --------------------------------------------------------------------------------

    if (navbarPlaceholder) {
        navbarPlaceholder.innerHTML = navbarHTML;
    }

    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = footerHTML;
    }
    
    // --------------------------------------------------------------------------------
    // 4. INITIALIZE ANY JAVASCRIPT THAT DEPENDS ON THE NEWLY ADDED HTML
    //    This is crucial! The mobile menu script must run *after* the navbar is created.
    // --------------------------------------------------------------------------------
    
    const menuToggle = document.querySelector('.menu-toggle');
    const rightSide = document.querySelector('.rightside');

    if (menuToggle && rightSide) {
        menuToggle.addEventListener('click', () => {
            // This toggles the 'show' class to display the mobile menu
            rightSide.classList.toggle('show');
        });
    }

});