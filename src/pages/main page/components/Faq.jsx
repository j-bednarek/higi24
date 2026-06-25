import { useScrollAnimation } from '../../../hooks/useScrollAnimation'
import '../styles/faq.css';
export default function Faq(){
    useScrollAnimation(".animate-on-scroll");
    return(

       <div className="faqContainer">
        <div className="faq">
            <div className="faqLeft questions animate-on-scroll fade-in">
                <h5>Często </h5>
                <h2>Zadawane Pytania O Nasze Produkty </h2>
                <h4>Znajdź odpowiedzi na typowe pytania dotyczące naszych produktów higienicznych i czyszczących, pomagając Ci podejmować świadome decyzje dla potrzeb Twojej firmy. </h4>
            </div>
            <div className="faqRight questions ">
                <div className="animate-on-scroll scale-in"><h3>Jakie typy dozowników oferujecie? </h3>
                <h5>ferujemy różnorodne dozowniki, w tym do mydła, ręczników papierowych i środków dezynfekcyjnych, zaprojektowane z myślą o trwałości i higienie w miejscach o dużym ruchu. Poznaj naszą ofertę!</h5>
                </div>
                <div className="animate-on-scroll scale-in"><h3>Czy wasze środki czyszczące są ekologiczne?</h3>
                <h5> Oferujemy różnorodne dozowniki, w tym do mydła, ręczników papierowych i do okien, zaprojektowane z myślą o trwałości i higienę w miejscach o dużym ruchu. Poznaj naszą ofertę!</h5>
                </div>
            </div>
        </div>
       </div>
    )
}