import React from 'react'
import "./Contact.css"
import msg from "../../assets/msg.png"
import mail from "../../assets/mail.png"
import phone from "../../assets/phone.webp"
import location from "../../assets/location.webp"

const Contact = () => {
     const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "1fb7d659-418f-4a31-81e8-b7e8d58db642");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Email sent successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <div className='contact'>
        <div className="contact-col">
            <h3>Send us message  <img src={msg} alt="" /></h3>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Qui nam quam quo alias vitae, eaque officiis ullam reiciendis cumque reprehenderit molestias, maiores fugiat molestiae, tenetur officia quaerat maxime eius odio?</p>
            <ul>
                <li> <img src={mail} alt="" />malikmaharjan@gmail.com</li>
                <li> <img src={phone} alt="" />9847346637</li>
                <li> <img src={location} alt="" />Kathmandu, NEPAL</li>
            </ul>
        </div>
        <div className="contact-col">
            <form action="" onSubmit={onSubmit}>
                <label htmlFor="name">Your Name:</label>
                <input name='Name' type="text" placeholder='Enter your name..'  required/>
                <label htmlFor="phone">Phone Number</label>
                <input name='Number' type="number" placeholder='Enter your  number...' required/>
                <label htmlFor="message">Write your message here</label>
                <textarea name="Message" id="" placeholder='Write your message here' rows="6" required></textarea>
                <button className='btn btn-color'>Submit Now</button>
            </form>
            <span>{result}</span>
        </div>
    </div>
  )
}

export default Contact