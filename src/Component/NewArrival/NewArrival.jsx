import React,{useRef} from 'react'
import "./NewArrival.css"
import arrow from "../../assets/arrow.png"
import men1 from "../../assets/men3.jpg"
import men2 from "../../assets/men2.avif"
import men3 from "../../assets/men2.avif"
import men4 from "../../assets/men3.jpg"
import kids from "../../assets/kids.webp"
import bg from "../../assets/bg.png"
import bg3 from "../../assets/bg3.jpg"
import bg5 from "../../assets/bg5.jpg"
import bg6 from "../../assets/bg6.jpg"

const NewArrival = () => {
    const handle = useRef();
    let tx = 0;

    const handlegofront = () => {
        if (tx > -52) {
            tx -= 16.6;
        }
        handle.current.style.transform = `translateX(${tx}%)`;
    }

    const handlegoback= () => {
        if (tx < 0) {
            tx += 16.6;
        }
        handle.current.style.transform = `translateX(${tx}%)`
    }
    return (
        
    <div className='newarrival'>
        <img src={arrow} alt="" className='gofront'onClick={handlegofront} />
        <img src={arrow} alt="" className='goback' style={{transform:"scaleX(-1)"}} onClick={handlegoback}/>
        <div className="slideer">
             <ul ref={handle}>
                    <li>
                        <div className="slidee">
                            <img src={men1} alt="" />
                            <h2 className='arrival-name'>Adidas Samba</h2>
                            <p>100$</p>
                            <button className='arrival-btn'>Add to cart</button>
                        </div>
                    </li>

                    <li>
                        <div className="slidee">
                            <img src={kids} alt="" />
                            <h2 className='arrival-name'>Nike kids</h2>
                            <p>60$</p>
                            <button className='arrival-btn'>Add to cart</button>
                        </div>
                    </li>

                    <li>
                        <div className="slidee">
                            <img src={bg} alt="" />
                            <h2 className='arrival-name'>Nike SB dunk</h2>
                            <p>200$</p>
                            <button className='arrival-btn'>Add to cart</button>
                        </div>
                    </li>

                    <li>
                        <div className="slidee">
                            <img src={bg3} alt="" />
                            <h2 className='arrival-name'>Adidas f-50</h2>
                            <p>150$</p>
                            <button className='arrival-btn'>Add to cart</button>
                        </div>
                    </li>

                     <li>
                        <div className="slidee">
                            <img src={bg5} alt="" />
                            <h2 className='arrival-name'>FlyteFoam 2</h2>
                            <p>180$</p>
                            <button className='arrival-btn'>Add to cart</button>
                        </div>
                    </li>

                    <li>
                        <div className="slidee">
                            <img src={bg6} alt="" />
                            <h2 className='arrival-name'>Oprah-Worn Vionic </h2>
                            <p>140$</p>
                            <button className='arrival-btn'>Add to cart</button>
                        </div>
                    </li>
                </ul>
                
            
        </div>
    </div>
  )
}

export default NewArrival