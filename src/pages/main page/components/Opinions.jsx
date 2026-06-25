import client1 from "../assets/client1.jpeg"
import client2 from "../assets/client2.jpeg"
import client3 from "../assets/client3.jpeg"
import { useScrollAnimation } from '../../../hooks/useScrollAnimation'
import '../styles/opinions.css';

export default function Opinions(){
    useScrollAnimation(".animate-on-scroll");
    
    return(
        <div className="opinionsContainer">
            <div className="opinions">
                <div className="opinionsHeader animate-on-scroll fade-in slide-up">
                    <h2>Co Mówią O Nas Nasi Klienci</h2>
                    <h4>Przeczytaj opinie naszych zadowolonych klientów, podkreślające nasze zaangażowanie w jakość, obsługę i pozytywny wpływ, jaki mieliśmy na ich firmy.</h4>
                </div>
                
                <div className="clientOpinions">
                    <div className="opinion animate-on-scroll scale-up">
                        <h1><i className="fa-solid fa-quote-left"></i></h1>
                        <h5>HIGI24 zmieniło nasze biuro! Produkty są najwyższej jakości, a ich obsługa niezrównana. Gorąco polecam każdej firmie.</h5>
                        <div className="client">
                            <img src={client1} alt="client1" /> 
                            <h5>Karol K.</h5>
                        </div>
                    </div>

                    <div className="opinion animate-on-scroll scale-up">
                        <h1><i className="fa-solid fa-quote-left"></i></h1>
                        <h5>Używamy HIGI24 od lat i ich produkty nigdy nie zawodzą. Jakość, niezawodność i doskonała obsługa klienta.</h5>
                        <div className="client">
                            <img src={client2} alt="client2" /> 
                            <h5>Bartek W.</h5>
                        </div>
                    </div>

                    <div className="opinion animate-on-scroll scale-up">
                        <h1><i className="fa-solid fa-quote-left"></i></h1>
                        <h5>Środki czyszczące to prawdziwa rewolucja! Tak wydajne i łatwe w użyciu. Nasz personel sprzątający je uwielbia. Dziękujemy!</h5>
                        <div className="client">
                            <img src={client3} alt="client3" /> 
                            <h5>Kasia S.</h5>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}