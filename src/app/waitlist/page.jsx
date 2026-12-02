"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Container, Form, Image, Modal } from "react-bootstrap";

import "../../../public/assets/css/home.css";
import "../../../public/assets/css/user.css";
import { useTheme } from "@/app/context/ThemeContext";

const Page = () => {
	const { isNightMode } = useTheme();

	const [email, setEmail] = useState("");
	const [showWaitlistModal, setShowWaitlistModal] = useState(false);

	useEffect(() => {
		document.body.classList.add("loginbanner");
		document.body.classList.remove("userpanelpage");

		return () => {
			document.body.classList.remove("loginbanner");
		};
	}, []);

	const handleJoinWaitlist = (e) => {
		e.preventDefault();
		setShowWaitlistModal(true);
	};

	const handleCloseWaitlistModal = () => {
		setShowWaitlistModal(false);
	};

	return (
		<section className="formbg">
			<Container className="sign">
				<div className="formboxbg">
					<div className="rightsideformbox">
						<Form className="siteformbg" onSubmit={handleJoinWaitlist}>
							<div className="login-form">
								<div className="loginformbox">
									<Link href="/" className="lgimg mb-4">
										<Image
											src={
												isNightMode
													? "/assets/images/logo-light.svg"
													: "/assets/images/logo.png"
											}
											width={50}
											height={50}
											alt="BitsBuys"
											className="logo"
										/>
									</Link>

									<div className="logcenterbox">
										<h3 className="heading-title pb-1">Join the Waitlist</h3>
										<p className="content">
											Be among the first to access BitsBuys
										</p>

										<div className="formcontentbox">
											<Form.Group className="form-group mb-3">
												<Form.Control
													type="email"
													placeholder="Email address"
													value={email}
													onChange={(e) => setEmail(e.target.value)}
													aria-label="Email address"
													style={{ height: "48px" }}
												/>
											</Form.Group>
										</div>
										<button
											type="submit"
											className="btn sitebtn w-100"
											id="submit"
										>
											Join Waitlist
										</button>

										<p className="content mt-3 text-center">
											We&apos;ll email you when your access is ready.
										</p>
									</div>
								</div>
							</div>
						</Form>
					</div>
				</div>
			</Container>

			<Modal
				show={showWaitlistModal}
				onHide={handleCloseWaitlistModal}
				className="modalbgt authmodal"
				centered
			>
				<Modal.Header closeButton className="border-0 pb-0" />

				<Modal.Body className="text-center pt-1 pb-4 px-4">
					<div className="d-flex justify-content-center mb-3">
						<svg
							key={showWaitlistModal ? "waitlist-svg-open" : "waitlist-svg-closed"}
							className="waitlist-icon-stage"
							width="124"
							height="100"
							viewBox="0 0 124 100"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
							aria-hidden="true"
						>
							<defs>
								<clipPath id="waitlistCardClip">
									<rect x="22" y="0" width="80" height="86" rx="6" />
								</clipPath>
								<linearGradient
									id="waitlistEnvBack"
									x1="62"
									y1="24"
									x2="62"
									y2="86"
									gradientUnits="userSpaceOnUse"
								>
									<stop offset="0%" stopColor="#168D61" />
									<stop offset="100%" stopColor="#09563B" />
								</linearGradient>
								<linearGradient
									id="waitlistEnvFront"
									x1="62"
									y1="42"
									x2="62"
									y2="90"
									gradientUnits="userSpaceOnUse"
								>
									<stop offset="0%" stopColor="#1CA170" />
									<stop offset="100%" stopColor="#0D6E4B" />
								</linearGradient>
								<linearGradient
									id="waitlistEnvFlap"
									x1="62"
									y1="56"
									x2="62"
									y2="90"
									gradientUnits="userSpaceOnUse"
								>
									<stop offset="0%" stopColor="#28B982" />
									<stop offset="100%" stopColor="#0F7954" />
								</linearGradient>
							</defs>

							{/* Confetti accents (left) */}
							<g className="waitlist-confetti-l1">
								<rect
									x="18"
									y="14"
									width="4"
									height="9"
									rx="2"
									transform="rotate(-24 18 14)"
									fill="#38BDF8"
								/>
							</g>
							<g className="waitlist-confetti-l2">
								<path
									d="M6 25L18 33L15 37L3 28Z"
									fill="#FACC15"
								/>
							</g>
							<g className="waitlist-confetti-l3">
								<rect
									x="3"
									y="42"
									width="10"
									height="4"
									rx="2"
									transform="rotate(8 3 42)"
									fill="#86EFAC"
								/>
							</g>

							{/* Confetti accents (right) */}
							<g className="waitlist-confetti-r1">
								<rect
									x="101"
									y="14"
									width="4"
									height="9"
									rx="2"
									transform="rotate(24 101 14)"
									fill="#4ADE80"
								/>
							</g>
							<g className="waitlist-confetti-r2">
								<path
									d="M117 25L105 33L108 37L120 28Z"
									fill="#F59E0B"
								/>
							</g>
							<g className="waitlist-confetti-r3">
								<circle cx="110" cy="43" r="2.6" fill="#4ADE80" />
							</g>

							{/* Open envelope top flap */}
							<path
								d="M22 39L57 17C60 15 64 15 67 17L102 39V84C102 87.3137 99.3137 90 96 90H28C24.6863 90 22 87.3137 22 84V39Z"
								fill="url(#waitlistEnvBack)"
							/>

							{/* White card inside envelope (clipped so slide-up stays inside envelope) */}
							<g clipPath="url(#waitlistCardClip)">
								<g className="waitlist-card-group">
									<rect
										x="31"
										y="16"
										width="62"
										height="58"
										rx="7"
										fill="#F8FAFC"
									/>

									{/* Green checkmark circle on card */}
									<circle
										className="waitlist-check-badge"
										cx="62"
										cy="40"
										r="14"
										fill="#0B7B56"
									/>
									<path
										className="waitlist-check-stroke"
										d="M55.5 40.5L60 45L69 35.5"
										stroke="#FFFFFF"
										strokeWidth="3.2"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
								</g>
							</g>

							{/* Envelope side folds */}
							<path
								d="M22 39L62 66L22 88V39Z"
								fill="url(#waitlistEnvFront)"
							/>
							<path
								d="M102 39L62 66L102 88V39Z"
								fill="url(#waitlistEnvFront)"
							/>

							{/* Envelope bottom fold */}
							<path
								d="M22 87C22 88.6569 24.6863 90 28 90H96C99.3137 90 102 88.6569 102 87L67 61C64 58.8 60 58.8 57 61L22 87Z"
								fill="url(#waitlistEnvFlap)"
							/>
						</svg>
					</div>

					<h4
						className="fw-bold mb-2"
						style={{
							fontSize: "24px",
							lineHeight: "32px",
							color: isNightMode ? "#111111" : "#ffffff"
						}}
					>
						You&apos;re on the Waitlist! 🎉
					</h4>

					<p
						className="mb-4 mx-auto"
						style={{
							maxWidth: "360px",
							fontSize: "14.5px",
							lineHeight: "22px",
							color: isNightMode ? "#4E4F4A" : "rgba(255, 255, 255, 0.8)"
						}}
					>
						Thanks for joining BitsBuys. We&apos;ll notify you by email as soon as your access is ready.
					</p>

					<button
						type="button"
						className="btn sitebtn w-100 py-2"
						onClick={handleCloseWaitlistModal}
					>
						Got it
					</button>
				</Modal.Body>
			</Modal>
		</section>
	);
};

export default Page;
