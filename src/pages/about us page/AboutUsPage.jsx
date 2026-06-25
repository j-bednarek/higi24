import HeaderMenu from "../main page/components/headerMenu"
import Footer from "../main page/components/Footer"
import { useNavigate } from 'react-router-dom'
import './aboutUsPage.css'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import img from './assets/city-buildings-with-sunset-reflection.jpg'
import icon1 from './assets/shieldicon.png'
import icon2 from './assets/truckIcon.png'
import icon3 from './assets/diamondIcon.png'
import listImg from './assets/chevron_forward_100dp_E3E3E3_FILL0_wght400_GRAD0_opsz48.png'
import image from './assets/15.jpg'
import tenzi from './assets/tenziP.png'
import borg from './assets/borg.png'
import burzil from './assets/burzil.png'
import splart from './assets/splart.png'
import vdm from './assets/vdm.png'
import impeco from './assets/21554e5c42787efa3444898c71ce62f1.jpg'
import medisept from './assets/medisept.webp'
import merida from './assets/merida.png'
import higi24 from './assets/logo.png'

export default function MainPage(){
              useScrollAnimation(".animate-on-scroll");
        const navigate = useNavigate(); 
        const goToPage = (path) => {
                navigate(path);
                window.scrollTo(0, 0);
        }
return(
        <div className="aboutUsPageWrapper">
        <div className="menu-container">
             <HeaderMenu />
        </div>
        <div className="top">
                <h1>HIGI24 - TWÓJ NOWY PARTER</h1>
        </div>
        <div className="mid animate-on-scroll fade-in">
                <h2> Czym jest HIGI24? </h2>
                <h4>Firma HIGI24 mieści się w Radomiu i jest owocem pracy ludzi, których łączy pasja i profesjonalizm. Rozwijamy się aby móc Państwu zaoferować szeroką gamę asortymentu. Posiadamy dziesięcioletnie doświadczenie w sprzedaży wysyłkowej.</h4>
               
        </div>
        <div className="bot animate-on-scroll slide-left">
                <div className="left">
                        <h2>Twoja Satysfakcja z Zakupów to Nasz Priorytet</h2>
                        <h4>Naszym głównym celem jest zapewnienie Państwu satysfakcji z zakupów. Dołożymy wszelkich starań, aby każdy z naszych Klientów został potraktowany w sposób indywidualny, zgodnie z najwyższymi standardami obsługi. Gwarantujemy, że znajdą Państwo u nas nie tylko bogatą ofertę produktów w najniższych cenach, lecz także uzyskacie wszystkie niezbędne porady i odpowiedzi na pytania dzięki którym dokonają Państwo w pełni zadowalającego wyboru.</h4></div>
                <div className="right animate-on-scroll fade-in"><img src={img} alt="futuristic business image" /></div>
             
        </div>
        <div className="offers animate-on-scroll slide-right">
                 <div >
                <img src={image} className="img" alt="clean room image" />
                </div>
                <div>
                <h2>W naszym sklepie oferujemy Państwu asortyment wyposażenia toalet i łazienek:</h2>
                <ul>
                        <li> <img src={listImg}style={{filter: "hue-rotate(60deg)"}} alt=">" /> dozowniki do ręczników, papieru i mydła</li>
                        <li> <img src={listImg}style={{filter: "hue-rotate(120deg)"}} alt=">" /> sprzęt do sprzątania tj. wózki do sprzątania, wózki serwisowe i hotelowe, mopy, kije teleskopowe, ściągaczki</li>
                        <li><img src={listImg}style={{filter: "hue-rotate(180deg)"}} alt=">" /> materiały eksploatacyjne tj. ręczniki papierowe, papiery toaletowe, czyściwa, odświeżacze powietrza, mydła do rąk</li>
                        <li><img src={listImg}style={{filter: "hue-rotate(240deg)"}} alt=">" /> chemia profesjonalna</li>
                        <li><img src={listImg}style={{filter: "hue-rotate(300deg)"}} alt=">" /> suszarki do rąk, suszarki basenowe, suszarki kieszeniowe i wiele innych.</li>
                </ul>
                </div>
                
               
        </div>
        
     
        <div className="advantages animate-on-scroll slide-up">
                   <h2 className="h1Adv">Co wyróżnia naszą ofertę?</h2>
                <section className="advantagesContainer">
                <div>
                        <img src={icon3} alt="icon equipment" />
                        <h3>Kompleksowe wyposażenie</h3>
                        
                        <h5>Dzięki bogatej ofercie polskich i zagranicznych producentów wyposażyliśmy łazienki i toalety w takich jednostkach użyteczności publicznej jak szkoły, uczelnie wyższe, szpitale, banki, komendy policji, zakłady karne, urzędy państwowe, kina, teatry, lotniska oraz hotele. </h5>
                </div>
                  <div>
                        <img src={icon1} alt="icon good price" />
                        <h3>Gwarancja dobrej ceny</h3>
                        
                        <h5>Sprawdzony łańcuch dostaw i wieloletnie kontrakty sprawiają, że jesteśmy w stanie zagwarantować Państwu naprawdę dobrą cenę. Nie tolerujemy półśrodków, nie szukamy oszczędności - szukamy wartości, którą możemy Państwu zapewnić naszym asortymentem.</h5>
                </div>   <div>
                        <img src={icon2} alt="icon fast delivery" />
                        <h3>Szybka wysyłka</h3>
                        
                        <h5>Każdego dnia roboczego wysyłamy setki paczek. Każdy towar starannie sprawdzamy przed nadaniem, przygotowujemy do bezpiecznej wysyłki. Mogą być Państwo pewni, że doręczona Wam paczka będzie bezpieczna, świetnie zapakowana i prędko nadana.</h5>
                </div>
                </section>
                
        </div>

                <section className="partners animate-on-scroll slide-up">
                        <section className="partner">
                                  <h2 className="h1Adv">W naszym sklepie znajdą Państwo produkty czołowych producentów na rynku jakimi są:</h2>
 <div className="partners-grid">
        <img src={tenzi} alt="tenzi logo" />
        <img src={borg} alt="borg logo" />
        <img src={vdm} alt="vdm logo" />
        <img src={splart} alt="splart logo" />
        <img src={burzil} alt="burzil logo" />
        <img src={impeco} alt="impeco logo" />
        <img src={medisept} alt="medisept logo" />
        <img src={merida} alt="merida logo" />
        <img src={higi24} alt="higi24 logo" className="animation" />
</div>
                        </section>

                </section>



        <div className="contact ">
                <h1 className="animate-on-scroll fade-in">Skontaktuj się z nami</h1>
                 <h4 className="animate-on-scroll fade-in">
            Masz pytania dotyczące naszej oferty lub potrzebujesz indywidualnej wyceny?
            Chętnie pomożemy! Skorzystaj z formularza kontaktowego, a nasz zespół
            odpowie na Twoją wiadomość najszybciej jak to możliwe.
        </h4>
         <button className="prodBtn animate-on-scroll fade-in" onClick={() => goToPage('/contact')}>
            Przejdź do formularza kontaktowego
        </button>
        </div>
         <Footer />
         </div>
)
}