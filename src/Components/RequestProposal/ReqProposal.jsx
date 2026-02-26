import React from "react";
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import requestCSS from "./ReqProposal.module.css";

// ─── EmailJS Configuration ────────────────────────────────────────────────────
// Replace these three values with your own from https://www.emailjs.com/
const EMAILJS_SERVICE_ID  = "YOUR_SERVICE_ID";   // e.g. "service_abc123"
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";  // e.g. "template_xyz789"
const EMAILJS_PUBLIC_KEY  = "YOUR_PUBLIC_KEY";   // e.g. "abcDEFghiJKL"
// ─────────────────────────────────────────────────────────────────────────────

const ReqProposal = () => {
	const formRef = useRef();

	// Build today's date as YYYY-MM-DD for the date input default
	const now   = new Date();
	const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

	const [date, setCurrentDate] = useState(today);
	const [sending, setSending]  = useState(false);

	const [formData, setFormData] = useState({
		company:     "",
		name:        "",
		market:      "",
		email:       "",
		countrycode: "",
		phone:       "",
		destination: "",
		travelDate:  today,
		groupsize:   "",
		eventtype:   "",
		budget:      "",
		notes:       "",
	});

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	// ── EmailJS send ─────────────────────────────────────────────────────────
	// The template variables below must match the variable names you define
	// inside your EmailJS email template (e.g. {{company}}, {{name}}, …).
	const handleSubmit = async (e) => {
		e.preventDefault();
		setSending(true);

		const templateParams = {
			company:     formData.company,
			name:        formData.name,
			market:      formData.market,
			email:       formData.email,
			phone:       `${formData.countrycode} ${formData.phone}`,
			destination: formData.destination,
			travelDate:  formData.travelDate,
			groupsize:   formData.groupsize,
			eventtype:   formData.eventtype,
			budget:      formData.budget,
			notes:       formData.notes,
		};

		try {
			const result = await emailjs.send(
				EMAILJS_SERVICE_ID,
				EMAILJS_TEMPLATE_ID,
				templateParams,
				EMAILJS_PUBLIC_KEY
			);

			if (result.status === 200) {
				alert("✅ Your proposal request has been sent successfully!");
				// Reset form
				setFormData({
					company:     "",
					name:        "",
					market:      "",
					email:       "",
					countrycode: "",
					phone:       "",
					destination: "",
					travelDate:  today,
					groupsize:   "",
					eventtype:   "",
					budget:      "",
					notes:       "",
				});
				setCurrentDate(today);
			}
		} catch (error) {
			console.error("EmailJS error:", error);
			alert("❌ Something went wrong. Please try again or contact us directly.");
		} finally {
			setSending(false);
		}
	};
	// ─────────────────────────────────────────────────────────────────────────

	return (
		<div className={`${requestCSS.proposal_wrapper} section`} id="reqproposal">
			<div className={requestCSS.caption}>
				<h1>Request a Proposal</h1>
				<p>
					Tell us your plan and Visit Asia DMC will design the perfect trip for
					you.
				</p>
			</div>

			<div className={requestCSS.imageContainer}>
				<p>
					<h1>Let's Build Your Next Event in Southeast Asia</h1>
				</p>
			</div>

			<div className={requestCSS.proposal}>
				<div>
					<h1>
						At Visit Asia DMC, <br />
						We Value Your Inquiries and Feedbacks
					</h1>
				</div>

				<div>
					<form ref={formRef} onSubmit={handleSubmit}>
						<div>
							<input
								name="company"
								placeholder="Company Name"
								value={formData.company}
								onChange={handleChange}
							/>
							<input
								name="name"
								placeholder="Contact Person"
								required
								value={formData.name}
								onChange={handleChange}
							/>
							<input
								name="market"
								placeholder="Market"
								required
								value={formData.market}
								onChange={handleChange}
							/>
							<input
								type="email"
								name="email"
								placeholder="Email Address"
								required
								value={formData.email}
								onChange={handleChange}
							/>
							<PhoneInput
								placeholder="Phone Number"
								country={"us"}
								value={formData.countrycode + formData.phone}
								onChange={(value, country) => {
									const dialCode = country.dialCode;
									const phNumber  = value.replace(dialCode, "");
									setFormData((prev) => ({
										...prev,
										countrycode: `+${dialCode}`,
										phone:       phNumber,
									}));
								}}
								containerStyle={{ marginBottom: "10px", paddingLeft: "193px" }}
								containerClass={requestCSS.phone_container}
							/>
							<input
								name="destination"
								placeholder="Preferred Destination"
								value={formData.destination}
								onChange={handleChange}
							/>
							<input
								type="date"
								name="travelDate"
								value={formData.travelDate}
								onChange={handleChange}
							/>
							<input
								name="groupsize"
								placeholder="Group Size"
								value={formData.groupsize}
								onChange={handleChange}
							/>
							<input
								name="eventtype"
								placeholder="Event Type"
								value={formData.eventtype}
								onChange={handleChange}
							/>
							<input
								name="budget"
								placeholder="Budget Range"
								value={formData.budget}
								onChange={handleChange}
							/>
							<textarea
								name="notes"
								placeholder="Additional notes"
								value={formData.notes}
								onChange={handleChange}
							></textarea>

							<button type="submit" disabled={sending}>
								{sending ? "Sending…" : "Submit Request"}
							</button>
						</div>
					</form>
				</div>
			</div>
		</div>
	);
};

export default ReqProposal;
