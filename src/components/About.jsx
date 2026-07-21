const About = () => {
    return (
        <div style={{ padding: "40px 20px", maxWidth: "1000px", margin: "0 auto" }}>
            <h1 style={{ fontSize: "2.5rem", marginBottom: "20px", color: "#2c3e50" }}>
                About Our Hotel
            </h1>
            
            <div style={{ marginBottom: "30px", lineHeight: "1.8", color: "#555" }}>
                <p>
                    Welcome to <strong>Luxury Stays</strong>, your perfect destination for comfort, 
                    elegance, and exceptional hospitality. Since 2015, we've been dedicated to providing 
                    our guests with unforgettable experiences in the heart of the city.
                </p>
            </div>

            <div style={{ marginBottom: "30px" }}>
                <h2 style={{ fontSize: "1.8rem", marginBottom: "15px", color: "#2c3e50" }}>
                    Why Choose Us?
                </h2>
                <ul style={{ lineHeight: "2", color: "#555", paddingLeft: "20px" }}>
                    <li>✓ World-class amenities and modern rooms</li>
                    <li>✓ 24/7 customer support and concierge service</li>
                    <li>✓ Prime location near major attractions</li>
                    <li>✓ Award-winning restaurant and spa</li>
                    <li>✓ Free high-speed WiFi and fitness center</li>
                    <li>✓ Competitive prices with exceptional value</li>
                </ul>
            </div>

            <div style={{ marginBottom: "30px" }}>
                <h2 style={{ fontSize: "1.8rem", marginBottom: "15px", color: "#2c3e50" }}>
                    Our Mission
                </h2>
                <p style={{ lineHeight: "1.8", color: "#555" }}>
                    Our mission is to deliver outstanding hospitality by creating memorable experiences 
                    for every guest. We believe in attention to detail, sustainable practices, and 
                    building lasting relationships with our visitors.
                </p>
            </div>

            <div style={{ backgroundColor: "#f8f9fa", padding: "25px", borderRadius: "8px", marginTop: "30px" }}>
                <h3 style={{ color: "#2c3e50", marginBottom: "10px" }}>Quick Facts</h3>
                <p><strong>Established:</strong> 2015</p>
                <p><strong>Rooms:</strong> 150+ luxury accommodations</p>
                <p><strong>Staff:</strong> 200+ dedicated professionals</p>
                <p><strong>Rating:</strong> ⭐⭐⭐⭐⭐ 4.8/5</p>
            </div>
        </div>
    )
}

export default About