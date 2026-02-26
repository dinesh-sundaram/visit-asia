import React, { useRef } from "react";
import navCSS from "./../Nav/Nav.module.css";

function Nav() {
	const menu = useRef();

	const MenuHandler = () => {
		menu.current.classList.toggle(navCSS.activeMenu);
	};

	return (
		<div className={navCSS.Nav_wrapper}>
			<div className={navCSS.logo}>
				<a href="#">
					Visit Asia <span>.</span>{" "}
				</a>
			</div>

			<ul ref={menu}>
				<li>
					<a href="#home">Home</a>
				</li>
				<li>
					<a href="#about">About Us</a>
				</li>
				<li className={navCSS.dropdown}>
					<a href="#services">Services ▾</a>
					<ul className={navCSS.dropdown_menu}>
						<li>
							<a href="#meet-events">Meetings & Corporate Events</a>
						</li>
						<li>
							<a href="#travel-prgs">Incentive Travel Programs</a>
						</li>
						<li>
							<a href="#conference">Conferences & Congress Support</a>
						</li>
						
					</ul>
				</li>
				<li>
					<a href="#destinations">Destinations</a>
				</li>
				<li>
					<a href="#reqproposal">Request a Proposal</a>
				</li>
			</ul>

			<div className={navCSS.nav_btns}>
				<div className={navCSS.CallBtn}>
					<i className="ri-phone-line"></i>
					<p>
						+91 999 505 2930 <small>Call Your Travel Agent</small>
					</p>
				</div>
				<i
					className="ri-menu-2-line"
					onClick={MenuHandler}
					id={navCSS.bars}
				></i>
			</div>
		</div>
	);
}

export default Nav;
