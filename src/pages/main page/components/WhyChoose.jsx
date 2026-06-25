import img1 from "../assets/whyChoos1.jpeg"
import img2 from "../assets/img2.png"
import img3 from "../assets/img1.png"
import { useScrollAnimation } from '../../../hooks/useScrollAnimation'
import '../styles/whyChoose.css';

export default function WhyChoose(){
    useScrollAnimation(".animate-on-scroll");
    
    return(
        <div className="whyChooseContainer">
            <div className="whyChoose">
                <h3 className="h4whyChoose">Dlaczego my</h3>
                
                <div className="whyChooseHead animate-on-scroll fade-in slide-up">
                    <h1>HIGI24 Dla Twojej Firmy?</h1>
                    <h3>Zapewniamy najwyższej klasy rozwiązania higieniczne, gwarantując, że Twoja firma utrzymuje czyste, bezpieczne i profesjonalne środowisko, stale zwiększając produktywność i satysfakcję klientów.</h3>
                </div>

                <div className="imagesContainer top-images animate-on-scroll scale-up">
                    <img src={img1} alt="img1" />
                    <img src={img2} alt="img2" />
                    <img src={img3} alt="img3" />
                </div>

                <div className="imagesContainer bottom-sections animate-on-scroll scale-up">
                    <section className="left">
                        <h4>Zawsze</h4>
                        <h1>Konkurencyjne Ceny Gwarantowane</h1> 
                    </section>
                    <section className="right"> 
                        <h4>Po prostu</h4>
                        <h1>Zaufane Przez Wiodące Firmy</h1>
                    </section>
                </div>
                
            </div> 
        </div>
    )
}