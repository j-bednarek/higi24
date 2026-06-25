import dryerImg from '../assets/higi24 dryer.png'
import carImg from '../assets/higi24 car.png'
import toolsImg from '../assets/higi24 cleaning tools.png'
import { useNavigate } from 'react-router-dom'
import { useWindowSize } from '../../../hooks/useWindowSize'
import { useScrollAnimation } from '../../../hooks/useScrollAnimation'
import '../styles/offer.css';

export default function Offer(){
       const goToPage = (path) => {
        navigate(path);
        window.scrollTo(0, 0);
    }
    const goToCategory = (categoryName) => {
        navigate(`/products?category=${encodeURIComponent(categoryName)}`);
        window.scrollTo(0, 0);
    }
     const navigate = useNavigate()
    const { width, height } = useWindowSize();
      useScrollAnimation(".animate-on-scroll");
    return(
        <div className="offer">
            <div className="offerContent ">
                <h2 className="animate-on-scroll fade-in slide-up centerH2">HIGI24: Twój Zaufany Partner w Rozwiązaniach Higienicznych</h2>
                <h4 className='marginBot animate-on-scroll fade-in slide-up'>Dostarczamy wysokiej jakości produkty czyszczące i higieniczne, dostosowane do potrzeb Twojej firmy.</h4>

                <div className="offerSection animate-on-scroll fade-in slide-right">
                    <div className="left">
                        <h2>Szybka, Niezawodna Dostawa</h2>
                        <h4>Zapewniamy, że Twoja firma nigdy nie zabraknie niezbędnych produktów dzięki naszej sprawnej i efektywnej sieci dostaw.</h4>
                        <div className="buttonsContainer"> <button className='prodBtn' onClick={() => goToPage('/aboutUs')}>Więcej</button> <button className='prodBtn2' onClick={() => window.location.href = "https://higi24.pl"}>Sklep</button></div>
                    </div>
                    <div className="right">
                        <img src={dryerImg} alt="modern dryer" />
                    </div>

                </div>

                {width > 768 ? <div className="offerSection">
                     <div className="right animate-on-scroll fade-in slide-left">
                        <img src={carImg} alt="modern dryer" />
                    </div>
                    <div className="left">
                        <h2>Bezkompromisowa Jakość Produktów</h2>
                        <h4>Stawiamy na najlepszy wybór, zapewniając trwałość i skuteczność każdego oferowanego produktu.</h4>
                        <div className="buttonsContainer"> <button className='prodBtn' onClick={() => goToPage('/products')}>Produkty</button> <button className='prodBtn2' onClick={() => window.location.href = "https://higi24.pl"}>Sklep</button></div>
                    </div>
                </div> : <div className="offerSection">

                    <div className="left">
                        <h2>Bezkompromisowa Jakość Produktów</h2>
                        <h4>Stawiamy na najlepszy wybór, zapewniając trwałość i skuteczność każdego oferowanego produktu.</h4>
                        <div className="buttonsContainer"> <button className='prodBtn' onClick={() => goToPage('/products')}>Produkty</button> <button className='prodBtn2' onClick={() => window.location.href = "https://higi24.pl"}>Sklep</button></div>
                    </div>
                    <div className="right">
                        <img src={carImg} alt="modern dryer" />
                    </div>
                </div>}



                <div className="offerSection animate-on-scroll fade-in slide-right">
                    <div className="left">
                        <h2>Dedykowane Wsparcie B2B</h2>
                        <h4>Nasz zespół ekspertów zapewnia spersonalizowaną pomoc, gwarantując znalezienie idealnych rozwiązań dla Twojej firmy.</h4>
                        <div className="buttonsContainer"> <button className='prodBtn' onClick={() => goToPage('/contact')}>Kontakt</button> <button className='prodBtn2' onClick={() => window.location.href = "https://higi24.pl"}>Sklep</button></div>
                    </div>
                    <div className="right">
                        <img src={toolsImg} alt="modern dryer" />
                    </div>

                </div>
                <h5>Poznaj Nasze Kompleksowe Rozwiązania Higieniczne</h5>
            </div>

            <div className="offerContent features">

                <div className="offerSection animate-on-scroll slide-up">
                    <div className="left">

                        <h4>Efektywne zarządzanie odpadami</h4>
                        <h2>Kosze na śmieci Premium</h2>

                    </div>
                    <div className="right">
                        <h4>Odkryj naszą gamę trwałych i stylowych koszy na śmieci, zaprojektowanych do efektywnego zarządzania odpadami i utrzymania czystości w każdej przestrzeni roboczej.</h4>
                         <button className='prodBtn' onClick={() => goToCategory('Kosze na śmieci')}>Zobacz kosze</button>
                    </div>

                </div>
                     <div className="offerSection color animate-on-scroll slide-up">
                    <div className="left">

                        <h4>Skuteczne Środki Czyszczące</h4>
                        <h2>Doskonałe Rozwiązania Czyszczące</h2>

                    </div>
                    <div className="right">
                        <h4>Utrzymuj nieskazitelnie czystą przestrzeń dzięki naszym silnym i ekologicznym środkom czyszczącym, sformułowanym dla najwyższej wydajności, zapewniając jednocześnie zdrowe środowisko dla Twojej firmy.</h4>
                         <button className='prodBtn' onClick={() => goToCategory('Środki czystości')}>Kup Środki Czyszczące</button>
                    </div>

                </div>

                 <div className="offerSection animate-on-scroll slide-up">
                    <div className="left">

                        <h4>Efektywna Higiena Rąk</h4>
                        <h2>Zaawansowane Suszarki do Rąk</h2>

                    </div>
                    <div className="right">
                        <h4> Doświadcz nowego poziomu higieny rąk dzięki naszym wydajnym, energooszczędnym suszarkom do rąk, promującym czystość i oszczędzającym koszty w Twojej firmie. Promuj efektywność i higienę.</h4>
                         <button className='prodBtn' onClick={() => goToCategory('Suszarki')}>Zobacz Suszarki</button>
                    </div>

                </div>

            </div>
        </div>
    )
}
