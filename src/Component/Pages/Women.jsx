import React from "react";
import "./Women.css";
import men from "../../assets/men.jpg";
import men1 from "../../assets/men1.avif";
import men2 from "../../assets/men2.avif";
import men3 from "../../assets/men3.jpg";
import limited1 from "../../assets/limited1.webp"
import limited2 from "../../assets/limited2.jpg"
import limited3 from "../../assets/limited3.jpg"
import bg3 from "../../assets/bg3.jpg"
import men5 from "../../assets/men5.jpg";
import men6 from "../../assets/men6.webp";
import men7 from "../../assets/men7.jpg";
import men8 from "../../assets/men8.webp";
import men4 from "../../assets/men4.webp";
import limited4 from "../../assets/limited4.png"
import bg5 from "../../assets/bg5.jpg"
import bg6 from "../../assets/bg6.jpg"



const Women = () => {
  return (
    <div className="women ">
      <div className="images ">
        <div className="image">
          <img src={men3} alt="" />
          <div className="women_color">
            <h2 className='women-name'>Adidas Samba</h2>
            <p>110$</p>
            <button className="women-cart">Add to cart</button>
          </div>
     
        </div>

        <div className="image">
          <img src={bg5} alt="" />
          <div className="women_color">
            <h2 className="women-name">FlyteFoam 2</h2>
            <p>100$</p>
            <button className="women-cart">Add to cart</button>
          </div>
          
        </div>

        <div className="image">
          <img src={men2} alt="" />
          <div className="women_color">
            <h2 className='women-name'>Adidas Forum</h2>
            <p>230$</p>
            <button className="women-cart">Add to cart</button>
          </div>
        </div>

        <div className="image">
          <img src={men4} alt="" />
          <div className="women_color">
            <h2 className='women-name'>Jordan 4 retro</h2>
            <p>300$</p>
            <button className="women-cart">Add to cart</button>
          </div>
        </div>

        <div className="image">
          <img src={bg3} alt="" />
          <div className="women_color">
            <h2 className="women-name">Adidas f-50</h2>
            <p>200$</p>
            <button className="women-cart">Add to cart</button>
          </div>
        </div>

        <div className="image">
          <img src={men5} alt="" />
          <div className="women_color">
            <h2 className='women-name'>Calliber</h2>
            <p>70$</p>
            <button className="women-cart">Add to cart</button>
          </div>
        </div>

         <div className="image">
          <img src={men6} alt="" />
          <div className="women_color">
            <h2 className='women-name'>FlyteFoam</h2>
            <p>150$</p>
            <button className="women-cart">Add to cart</button>
          </div>
        </div>

        <div className="image">
          <img src={men7} alt="" />
          <div className="women_color">
            <h2 className="women-name">New Balance 530 Retro </h2>
            <p>250$</p>
            <button className="women-cart">Add to cart</button>
          </div>
        </div>

        <div className="image">
          <img src={men8} alt="" />
          <div className="women_color">
            <h2 className='women-name'> LV Monogram Black Denim </h2>
            <p>450$</p>
            <button className="women-cart">Add to cart</button>
          </div>
        </div>
        <br />
        <br />
        <span className="limited">
          <pre>Limited Edition</pre>
        </span>
        <br />
        <br />

         <div className="image">
          <img src={limited1} alt="" />
          <div className="women_color">
            <h2 className='women-name'>Deep blue Nike Jordan</h2>
            <p>1200$</p>
            <button className="women-cart">Add to cart</button>
          </div>
        </div>

        <div className="image">
          <img src={bg6} alt="" />
          <div className="women_color">
            <h2 className="women-name">Oprah-Worn Vionic</h2>
            <p>900$</p>
            <button className="women-cart">Add to cart</button>
          </div>
        </div>

        <div className="image">
          <img src={limited3} alt="" />
          <div className="women_color">
            <h2 className='women-name'>Adidas Adizero</h2>
            <p>750$</p>
            <button className="women-cart">Add to cart</button>
          </div>
        </div>

        
      </div>
    </div>
  );
};

export default Women;
