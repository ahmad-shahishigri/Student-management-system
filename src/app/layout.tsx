import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Student Records Management",
  description: "Manage and search student records easily using Supabase",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Navbar */}
        <header className="navbar">
          <h1 >🎓 Student Records</h1>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/">Add Student</Link>
            <Link href="/">Search Student</Link>
            {/* <Link href="/dashboard">Dashboard</Link> */}
          </nav>
        </header>

        {/* Main Content */}
        <main className="content">{children}</main>

       {/* Footer */}
<footer className="footer">
  <div className="footer-container">
    {/* Left Section */}
    <div className="footer-info">
      <h3>📘 Sharp Student Management System</h3>
      <p>Empowering schools to manage student data efficiently and securely.</p>
    </div>

    {/* Center Section */}
    <div className="footer-contact">
      <h4>Contact Us</h4>
      <p><strong>Phone:</strong> 0310-58552999</p>
      <p><strong>Email:</strong> info@studentsahara.com</p>
      <p><strong>Address:</strong> Saidpur Road, Rawalpindi</p>
    </div>

    {/* Right Section */}
    <div className="footer-social">
      <h4>Follow Us</h4>
      <div className="social-icons">
        <a href="https://wa.me/9231058552999" target="_blank" title="WhatsApp">
          <img src="/icons/whatsapp.svg" alt="WhatsApp" />
        </a>
        <a href="https://facebook.com" target="_blank" title="Facebook">
          <img src="/icons/facebook.svg" alt="Facebook" />
        </a>
      </div>
    </div>
  </div>

  {/* Bottom Bar */}
  <div className="footer-bottom">
    <p>
      © {new Date().getFullYear()} All Rights Reserved | Built with 💙 by{" "}
      <strong>Ahmad Shahi</strong>
    </p>
  </div>
</footer>

{/* Internal CSS */}
<style>{`
   body {
            margin: 0;
            padding: 0;
            font-family: "Inter", sans-serif;
            background-color: #f9fafb;
            color: #1e293b;
          }
          h1{
          color:white;}

          /* Navbar */
          .navbar {
            background-color: #2563eb;
            color: white;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 16px 40px;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
          }
          .navbar h1 {
            margin: 0;
            font-size: 1.25rem;
            font-weight: 600;
          }
          .navbar nav a {
            color: white;
            margin-left: 20px;
            text-decoration: none;
            font-weight: 500;
            transition: color 0.3s ease;
          }
          .navbar nav a:hover {
            color: #dbeafe;
          }

          /* Main content */
          .content {
            max-width: 960px;
            margin: 50px auto;
            padding: 0 20px;
          }
  .footer {
    background-color: #0f172a; /* Deep navy */
    color: #cbd5e1;
    padding: 50px 20px 25px;
    margin-top: 60px;
    font-family: "Poppins", sans-serif;
  }

  .footer-container {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: wrap;
    max-width: 1100px;
    margin: 0 auto;
    gap: 40px;
  }

  .footer-info {
    flex: 1;
    min-width: 250px;
  }

  .footer-info h3 {
    color: #60a5fa;
    font-size: 1.4rem;
    margin-bottom: 10px;
  }

  .footer-info p {
    font-size: 0.95rem;
    color: #94a3b8;
    line-height: 1.6;
  }

  .footer-contact {
    flex: 1;
    min-width: 220px;
  }

  .footer-contact h4,
  .footer-social h4 {
    color: #93c5fd;
    font-size: 1.1rem;
    margin-bottom: 10px;
  }

  .footer-contact p {
    margin: 6px 0;
    font-size: 0.95rem;
    color: #cbd5e1;
  }

  .footer-social {
    flex: 1;
    min-width: 180px;
  }

  .social-icons {
    display: flex;
    gap: 12px;
    margin-top: 10px;
  }

  .social-icons a img {
    width: 28px;
    height: 28px;
    filter: brightness(0) invert(1);
    transition: transform 0.3s ease, filter 0.3s ease;
  }

  .social-icons a:hover img {
    transform: scale(1.15);
    filter: brightness(1.3);
  }

  .footer-bottom {
    text-align: center;
    margin-top: 40px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    padding-top: 15px;
    font-size: 0.9rem;
    color: #64748b;
  }

  @media (max-width: 768px) {
    .footer-container {
      flex-direction: column;
      text-align: center;
    }
    .social-icons {
      justify-content: center;
    }
  }
`}</style>

      </body>
    </html>
  );
}
