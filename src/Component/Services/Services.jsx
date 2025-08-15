import React from 'react'
import "./Services.css"

const Services = () => {
  return (
    <section className='services'>
          <div className="services-grid">
              <div className="service-card">
                  <h2> 🚚 Free & Fast Delivery</h2>
                  <p>We offer free shipping on all orders above [your threshold, e.g., ₹1000 or $50].
                    All orders are dispatched within 24–48 hours and delivered in 3–7 business days, depending on your location.</p>
              </div>

              <div className="service-card">
                  <h2> 🔁 Easy Return & Exchange Policy</h2>
                  <p>Not happy with the fit or style? You can return or exchange your sneakers within 7 days of delivery—no questions asked..</p>
              </div>

              <div className="service-card">
                  <h2>  🧼 Sneaker Care Guide</h2>
                  <p>Tips to keep your kicks clean and fresh: care for leather, mesh, suede, and more with our expert guide.</p>
              </div>

              <div className="service-card">
                  <h2>  📦 Order Tracking</h2>
                  <p>Track your order in real-time from confirmation to delivery, via email or SMS. Login for full history.</p>
              </div>

              <div className="service-card">
                  <h2>   👟 Sneaker Sizing Help</h2>
                  <p>Not sure what size to get? Use our fit guide with charts and brand-specific tips to find the right pair.</p>
              </div>

              <div className="service-card">
                  <h2> 💳 Secure Payments</h2>
                  <p>Shop safely with SSL encryption. Multiple payment options including UPI, COD, cards, and EMI.</p>
              </div>

              <div className="service-card">
                  <h2> 📞 24/7 Customer Support</h2>
                  <p>We’re here to help—anytime, anywhere.</p>
              </div>

              <div className="service-card">
                  <h2> 🛒 Bulk or Custom Orders</h2>
                  <p>Want to order in bulk or customize your sneakers? We accept bulk orders for groups, teams, or events.</p>
              </div>

              <div className="service-card">
                  <h2> 🎫 Referral & Reward Programs</h2>
                  <p>Earn while you shop ! earn loyalty points on every order, review, or social share—redeemable for discounts, free shipping, or limited-edition sneakers.</p>
              </div>

          </div>
    </section>
  )
}

export default Services