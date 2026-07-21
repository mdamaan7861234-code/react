import { useState } from "react";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        alert("Thank you! We'll get back to you soon.");
        setFormData({ name: "", email: "", phone: "", message: "" });
    };

    return (
        <div style={{ padding: "40px 20px", maxWidth: "1200px", margin: "0 auto" }}>
            <h1 style={{ fontSize: "2.5rem", marginBottom: "10px", color: "#2c3e50", textAlign: "center" }}>
                Contact Us
            </h1>
            <p style={{ textAlign: "center", color: "#555", marginBottom: "40px", fontSize: "1.1rem" }}>
                Have a question? We'd love to hear from you. Get in touch with us today!
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", marginBottom: "40px" }}>
                {/* Contact Form */}
                <div>
                    <h2 style={{ fontSize: "1.5rem", marginBottom: "20px", color: "#2c3e50" }}>Send us a Message</h2>
                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: "20px" }}>
                            <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold", color: "#333" }}>
                                Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                style={{
                                    width: "100%",
                                    padding: "10px",
                                    border: "1px solid #ddd",
                                    borderRadius: "5px",
                                    fontSize: "1rem",
                                    boxSizing: "border-box"
                                }}
                                placeholder="Your Name"
                            />
                        </div>

                        <div style={{ marginBottom: "20px" }}>
                            <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold", color: "#333" }}>
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                style={{
                                    width: "100%",
                                    padding: "10px",
                                    border: "1px solid #ddd",
                                    borderRadius: "5px",
                                    fontSize: "1rem",
                                    boxSizing: "border-box"
                                }}
                                placeholder="your@email.com"
                            />
                        </div>

                        <div style={{ marginBottom: "20px" }}>
                            <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold", color: "#333" }}>
                                Phone
                            </label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                style={{
                                    width: "100%",
                                    padding: "10px",
                                    border: "1px solid #ddd",
                                    borderRadius: "5px",
                                    fontSize: "1rem",
                                    boxSizing: "border-box"
                                }}
                                placeholder="+1 (555) 123-4567"
                            />
                        </div>

                        <div style={{ marginBottom: "20px" }}>
                            <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold", color: "#333" }}>
                                Message
                            </label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows="5"
                                style={{
                                    width: "100%",
                                    padding: "10px",
                                    border: "1px solid #ddd",
                                    borderRadius: "5px",
                                    fontSize: "1rem",
                                    fontFamily: "Arial, sans-serif",
                                    boxSizing: "border-box"
                                }}
                                placeholder="Write your message here..."
                            />
                        </div>

                        <button
                            type="submit"
                            style={{
                                width: "100%",
                                padding: "12px",
                                backgroundColor: "#ff6b6b",
                                color: "white",
                                border: "none",
                                borderRadius: "5px",
                                fontSize: "1rem",
                                fontWeight: "bold",
                                cursor: "pointer",
                                transition: "background-color 0.3s"
                            }}
                            onMouseEnter={(e) => (e.target.style.backgroundColor = "#ff5252")}
                            onMouseLeave={(e) => (e.target.style.backgroundColor = "#ff6b6b")}
                        >
                            Send Message
                        </button>
                    </form>
                </div>

                {/* Contact Information */}
                <div>
                    <h2 style={{ fontSize: "1.5rem", marginBottom: "20px", color: "#2c3e50" }}>Contact Information</h2>

                    <div style={{ marginBottom: "25px", padding: "15px", backgroundColor: "#f8f9fa", borderRadius: "8px" }}>
                        <h3 style={{ color: "#ff6b6b", marginBottom: "8px" }}>📍 Address</h3>
                        <p style={{ color: "#555", lineHeight: "1.6" }}>
                            123 Food Street<br />
                            Downtown District<br />
                            City, State 12345
                        </p>
                    </div>

                    <div style={{ marginBottom: "25px", padding: "15px", backgroundColor: "#f8f9fa", borderRadius: "8px" }}>
                        <h3 style={{ color: "#ff6b6b", marginBottom: "8px" }}>📞 Phone</h3>
                        <p style={{ color: "#555" }}>
                            <a href="tel:+15551234567" style={{ textDecoration: "none", color: "#ff6b6b", fontWeight: "bold" }}>
                                +1 (555) 123-4567
                            </a>
                        </p>
                    </div>

                    <div style={{ marginBottom: "25px", padding: "15px", backgroundColor: "#f8f9fa", borderRadius: "8px" }}>
                        <h3 style={{ color: "#ff6b6b", marginBottom: "8px" }}>✉️ Email</h3>
                        <p style={{ color: "#555" }}>
                            <a href="mailto:info@foodrestaurant.com" style={{ textDecoration: "none", color: "#ff6b6b", fontWeight: "bold" }}>
                                info@foodrestaurant.com
                            </a>
                        </p>
                    </div>

                    <div style={{ marginBottom: "25px", padding: "15px", backgroundColor: "#f8f9fa", borderRadius: "8px" }}>
                        <h3 style={{ color: "#ff6b6b", marginBottom: "8px" }}>🕐 Hours</h3>
                        <p style={{ color: "#555", lineHeight: "1.8" }}>
                            <strong>Mon - Thu:</strong> 10:00 AM - 10:00 PM<br />
                            <strong>Fri - Sat:</strong> 10:00 AM - 11:00 PM<br />
                            <strong>Sunday:</strong> 11:00 AM - 9:00 PM
                        </p>
                    </div>

                    <div style={{ padding: "15px", backgroundColor: "#fff3cd", borderRadius: "8px", border: "1px solid #ffc107" }}>
                        <p style={{ color: "#856404", margin: "0" }}>
                            <strong>Note:</strong> We're closed on major holidays. Call ahead for reservations!
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact