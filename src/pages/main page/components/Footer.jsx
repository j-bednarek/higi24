import { useWindowSize } from '../../../hooks/useWindowSize'
import { useNavigate } from 'react-router-dom'
import '../styles/footer.css'

export default function Footer(){
    const { width, height } = useWindowSize();
    const navigate = useNavigate();

    const goToCategory = (categoryName) => {
        navigate(`/products?category=${encodeURIComponent(categoryName)}`);
        window.scrollTo(0, 0);
    }

    const goToPage = (path) => {
        navigate(path);
        window.scrollTo(0, 0);
    }

    return(
        <div className="footerContainer">
            {width > 768 ? (
            <div className="footer">
                <div>
                    <h3>HIGI24</h3>
                    <h4 className='h4'>Higiena Dla Lepszego Biznesu</h4>
                    <button className="prodBtn" onClick={() => goToPage('/products')}>Nasze Produkty</button>
                </div>
                <ol>
                    <li className="bold">Firma</li>
                    <li onClick={() => goToPage('/')}>Strona główna</li>
                    <li onClick={() => goToPage('/aboutUs')}>O Nas</li>
                    <li onClick={() => goToPage('/contact')}>Kontakt</li>
                    <li onClick={() => goToPage('/products')}>Sklep</li>
                </ol>
                <ol>
                    <li className="bold">Produkty</li>
                    <li onClick={() => goToCategory('Kosze na śmieci')}>Kosze na Śmieci</li>
                    <li onClick={() => goToCategory('Suszarki')}>Suszarki</li>
                    <li onClick={() => goToCategory('Środki czystości')}>Środki czystości</li>
                    <li onClick={() => goToCategory('Materiały eksploatacyjne')}>Materiały eksploatacyjne</li>
                    <li onClick={() => goToCategory('Sprzęt do sprzątania')}>Sprzęt do sprzątania</li>
                    <li onClick={() => goToCategory('Wózki do sprzątania')}>Wózki do sprzątania</li>
                </ol>
                <ol>
                    <li className="bold">Social Media</li>
                    <li>Facebook</li>
                    <li>Instagram</li>
                    <li>LinkedIn</li>
                </ol>
                <ol>
                    <li className="bold">Skontaktuj się z nami</li>
                    <li>info@higi24.com</li>
                    <li>+48 123 456 789</li>
                    <li className='icons'>
                        <i className="fa-brands icon fa-instagram"></i>
                        <i className="fa-brands icon fa-facebook"></i>
                        <i className="fa-regular icon fa-lightbulb"></i>
                    </li>
                </ol>
            </div>
            ) : (
            <>
            <div className="footer">
                <div>
                    <h1>HIGI24</h1>
                    <h3>Higiena Dla Lepszego Biznesu</h3>
                    <button className="prodBtn" onClick={() => goToPage('/products')}>Nasze Produkty</button>
                </div>
            </div>
            <div className="footer flex">
                <ol>
                    <li className="bold">Firma</li>
                    <li onClick={() => goToPage('/aboutUs')}>O Nas</li>
                    <li onClick={() => goToPage('/contact')}>Kontakt</li>
                    <li onClick={() => goToPage('/products')}>Sklep</li>
                </ol>
                <ol>
                    <li className="bold">Produkty</li>
                    <li onClick={() => goToCategory('Kosze na śmieci')}>Kosze na Śmieci</li>
                    <li onClick={() => goToCategory('Suszarki')}>Suszarki</li>
                    <li onClick={() => goToCategory('Środki czystości')}>Środki czystości</li>
                    <li onClick={() => goToCategory('Materiały eksploatacyjne')}>Materiały eksploatacyjne</li>
                    <li onClick={() => goToCategory('Sprzęt do sprzątania')}>Sprzęt do sprzątania</li>
                    <li onClick={() => goToCategory('Wózki do sprzątania')}>Wózki do sprzątania</li>
                </ol>
            </div>
            <div className="footer flex">
                 <ol>
                    <li className="bold">Social Media</li>
                    <li>Facebook</li>
                    <li>Instagram</li>
                    <li>LinkedIn</li>
                </ol>
                <ol>
                    <li className="bold">Skontaktuj się z nami</li>
                    <li>info@higi24.com</li>
                    <li>+48 123 456 789</li>
                    <li className='icons'>
                        <i className="fa-brands icon fa-instagram"></i>
                        <i className="fa-brands icon fa-facebook"></i>
                        <i className="fa-regular icon fa-lightbulb"></i>
                    </li>
                </ol>
            </div>
            </>
            )}
        </div>
    )
}
