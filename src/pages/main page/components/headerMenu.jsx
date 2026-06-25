import { useWindowSize } from '../../../hooks/useWindowSize'
import '../styles/headerMenu.css';
import logo from '/logo.png'
import { useNavigate } from "react-router-dom";
import React from 'react';

export default function HeaderMenu(){
    const navigate = useNavigate();
    const [hamburgerState, updateHamburgerState] = React.useState(false)

    function handleClick(){
           updateHamburgerState(prev => !prev);
    }

    const goToPage = (path) => {
        console.log("ASDAS")
        navigate(path);
        window.scrollTo(0, 0);
        updateHamburgerState(false);
    }

    const { width, height } = useWindowSize();

    return(
        <div className="headerContainer1">
          <header>
           
            {width > 768 ? (
                <>
                    <img src={logo} className='animation' onClick={() => goToPage("/")} alt="" />
                    <ol className='menu'>
                        <button onClick={() => goToPage("/aboutUs")}>O nas</button>
                        <button onClick={() => goToPage("/contact")}>Kontakt</button>

                        <button onClick={() => window.location.href = "https://higi24.pl"}>Sklep</button>
                        <button className='prodBtn' onClick={() => goToPage("/products")}>Nasze produkty</button>
                    </ol>
                </>
            ) : (
                <>
                    {hamburgerState ? 
                        <i className="fa-solid hamburger slideHam fa-bars" onClick={handleClick}></i> : 
                        <i className="fa-solid hamburger fa-bars" onClick={handleClick}></i>
                    }
                
                    <ul className={`mobileHam ${!hamburgerState ? 'slide' : ''}`}>
                        <li><button onClick={() => goToPage("/")}>Strona główna</button></li>
                        <li><button onClick={() => goToPage("/aboutUs")}>O nas</button></li>
                        <li><button onClick={() => goToPage("/contact")}>Kontakt</button></li>
                        <li><button onClick={() => window.location.href = "https://higi24.pl"}>Sklep</button></li>
                        <li><button className='prodBtn' onClick={() => goToPage("/products")}>Nasze produkty</button></li>
                    </ul>
                </>
            )}
            
          </header>
        </div>
    )
}