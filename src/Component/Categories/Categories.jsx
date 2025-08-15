import React from 'react'
import "./Categories.css"
import men from "../../assets/men.jpg"
import women from "../../assets/women.jpg"
import kids from "../../assets/kids.webp"
import { Link } from 'react-router-dom'
import { HashLink } from 'react-router-hash-link'

const Categories = () => {
  return (
      <section className='categories'>
       <Link to="/men">
          <div className="category">
                <img src={men} alt="Men Category" />
              <div className="caption">
                <p>Men</p>
              </div>
          </div> 
       </Link>

      <Link to={"/women"}>
          <div className="category">
              <img src={women} alt="" />
              <div className="caption">
                <p>Women</p>
              </div>
          </div> 
      </Link>

      <Link to="/kids">
          <div className="category">
              <img src={kids} alt="" />
              <div className="caption">
                <p>kids</p>
              </div>
          </div> 
      </Link>
   </section>
  )
}

export default Categories