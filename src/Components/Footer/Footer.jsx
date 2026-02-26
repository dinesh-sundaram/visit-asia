import React from "react";
import footerCSS from "./../Footer/Footer.module.css";

function Footer() {
	return (
		<div className={`${footerCSS.Footer_wrapper} section`}>
			<div className={footerCSS.top_container}>
				<div className={footerCSS.logo}>
					<a href="#">Visit Asia</a>
				</div>
				<div className={footerCSS.social}>
					<i className="ri-facebook-line"></i>
					<i className="ri-instagram-line"></i>
					<i className="ri-twitter-x-line"></i>
					<i className="ri-youtube-line"></i>
				</div>
			</div>
			<div className={footerCSS.bottom_container}>
				<div className={footerCSS.footerLinks}>
					<h3>About Visit Asia</h3>
					<ul>
						<li>
							<a href="#">About Us</a>
						</li>
						<li>
							<a href="#">our History</a>
						</li>
						<li>
							<a href="#">Reviews</a>
						</li>
						<li>
							<a href="#">Destinations</a>
						</li>
						<li>
							<a href="#">Careers</a>
						</li>
					</ul>
				</div>
				<div className={footerCSS.footerLinks}>
					<h3>Destinations</h3>
					<ul>
						<li>
							<a href="#">USA</a>
						</li>
						<li>
							<a href="#">Latin Amerika</a>
						</li>
						<li>
							<a href="#">Asia</a>
						</li>
						<li>
							<a href="#">Europe</a>
						</li>
						<li>
							<a href="#">Africa</a>
						</li>
					</ul>
				</div>
				<div className={footerCSS.footerLinks}>
					<h3>Support</h3>
					<ul>
						<li>
							<a href="#">FAQ</a>
						</li>
						<li>
							<a href="#">Contact</a>
						</li>
						<li>
							<a href="#">Request a Quote</a>
						</li>
						<li>
							<a href="#">Booking Conditions</a>
						</li>
						<li>
							<a href="#">Recommendations</a>
						</li>
					</ul>
				</div>
				<div className={footerCSS.footerLinks}>
					<h3>Our NewsLetter</h3>
					<p>
						Delivering seamless, creative, and culturally rich event experiences
						across Southeast Asia for global corporate and agency clients.
					</p>

					<div className={footerCSS.inputWrapper}>
						<input type="email" placeholder="Enter your email" />
						<button>Subscribe</button>
					</div>
				</div>
			</div>
			<div className={footerCSS.footer_copyright}>
				<span>© Copyright by VISIT ASIA DMC 2026. All rights reserved.</span>
			</div>
		</div>
	);
}

export default Footer;
