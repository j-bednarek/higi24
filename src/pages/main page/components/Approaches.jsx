import { useScrollAnimation } from '../../../hooks/useScrollAnimation'
import { useNavigate } from 'react-router-dom'  
import '../styles/approaches.css';
export default function Approaches(){
 useScrollAnimation(".animate-on-scroll");
      const navigate = useNavigate()
    return(

        <div className="approchesContainer ">
            
           <h1 className='animate-on-scroll scale-up'>Podnieś Swoje Standardy Higieny</h1>
           <h4 className='animate-on-scroll scale-up'>Współpracuj z HIGI24 w zakresie niezawodnych rozwiązań higienicznych i czyszczących, zapewniając bezpieczniejsze, czystsze i zdrowsze środowisko dla Twojej firmy i klientów.</h4>
           <button className='prodBtn' onClick={() => navigate("/products")}>Zobacz Produkty</button>
     
        </div>
    )
}