import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import './contact.css';
import HeaderMenu from '../main page/components/headerMenu';
import Footer from '../main page/components/Footer';

import phoneIcon from './assets/phone_enabled_90dp_E3E3E3_FILL0_wght400_GRAD0_opsz48.png';
import homeIcon from './assets/home_90dp_E3E3E3_FILL0_wght400_GRAD0_opsz48.png';
import regionIcon from './assets/globe_90dp_E3E3E3_FILL0_wght400_GRAD0_opsz48.png';
import nipIcon from './assets/id_card_90dp_E3E3E3_FILL0_wght400_GRAD0_opsz48.png';
import warehouseIcon from './assets/warehouse_90dp_E3E3E3_FILL0_wght400_GRAD0_opsz48.png';
import mailIcon from './assets/mail_90dp_E3E3E3_FILL0_wght400_GRAD0_opsz48.png';
import bankIcon from './assets/account_balance_90dp_E3E3E3_FILL0_wght400_GRAD0_opsz48.png';
import buisnessIcon from './assets/business_chip_90dp_E3E3E3_FILL0_wght400_GRAD0_opsz48.png';

export default function ContactPage() {
    const form = useRef();
    const [status, setStatus] = useState(null);

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus('loading');

    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
            .then((result) => {
                console.log(result.text);
                setStatus('success');
                e.target.reset();
            }, (error) => {
                console.log(error.text);
                setStatus('error');
            });
    };

    return (
        <div className="contactWrapper">
            <div className="menu-container">
                <HeaderMenu />
            </div>

            <div className="contactPage">
                <h1>Skontaktuj się z nami</h1>
                <h3>
                    Jesteśmy do Twojej dyspozycji. Chętnie pomożemy dobrać odpowiednie rozwiązania higieniczne dla Twojej firmy, przygotujemy ofertę i odpowiemy na wszystkie pytania.
                    Wypełnij formularz lub skontaktuj się bezpośrednio — wrócimy z odpowiedzią tego samego dnia roboczego.
                </h3>

                <div className="main">
                    <div className="left">
                        <div className="contact-item">
                            <img src={buisnessIcon} alt="firma icon" />
                            <div className="info"><h2>Nazwa firmy</h2><h4>HIGI24 Łukasz Woźniak</h4></div>
                        </div>
                        <div className="contact-item">
                            <img src={homeIcon} alt="adres icon" />
                            <div className="info"><h2>Adres</h2><h4>Rwańska 8/12, 26-610 Radom</h4></div>
                        </div>
                        <div className="contact-item">
                            <img src={warehouseIcon} alt="magazyn icon" />
                            <div className="info"><h2>Magazyn</h2><h4>1905 Roku 21, 26-600 Radom</h4></div>
                        </div>
                        <div className="contact-item">
                            <img src={phoneIcon} alt="telefon icon" />
                            <div className="info"><h2>Telefon</h2><h4>+48 537 298 710</h4></div>
                        </div>
                        <div className="contact-item">
                            <img src={mailIcon} alt="email icon" />
                            <div className="info"><h2>Mail</h2><h4>biuro@higi24.pl</h4></div>
                        </div>
                        <div className="contact-item">
                            <img src={nipIcon} alt="nip icon" />
                            <div className="info"><h2>NIP</h2><h4>7962959382</h4></div>
                        </div>
                        <div className="contact-item">
                            <img src={regionIcon} alt="regon icon" />
                            <div className="info"><h2>Region</h2><h4>146075170</h4></div>
                        </div>
                        <div className="contact-item">
                            <img src={bankIcon} alt="bank icon" />
                            <div className="info"><h2>Numer konta</h2><h4>Santander Bank Polska S.A.<br/>16 1090 2590 0000 0001 5420 1967</h4></div>
                        </div>
                    </div>

                    <div className="right">
                        <form className="contact-form" ref={form} onSubmit={sendEmail}>
                            <div className="form-group">
                                <label>Imię i Nazwisko *</label>
                                <input type="text" name="user_name" placeholder="Jan Kowalski" required />
                            </div>

                            <div className="form-group">
                                <label>Adres Email *</label>
                                <input type="email" name="user_email" placeholder="jan@example.com" required />
                            </div>

                            <div className="form-group">
                                <label>Nazwa Firmy (opcjonalnie)</label>
                                <input type="text" name="company" placeholder="Twoja Firma" />
                            </div>

                            <div className="form-group">
                                <label>Numer Telefonu (opcjonalnie)</label>
                                <input type="tel" name="phone" placeholder="+48 123 456 789" />
                            </div>

                            <div className="form-group">
                                <label>Wiadomość *</label>
                                <textarea name="message" rows="5" placeholder="Treść wiadomości..." required></textarea>
                            </div>

                            <button type="submit" className="prodBtn" disabled={status === 'loading'}>
                                {status === 'loading' ? 'Wysyłanie...' : 'Wyślij wiadomość'}
                            </button>

                            {status === 'success' && <p className="msg-success">Wiadomość wysłana pomyślnie!</p>}
                            {status === 'error' && <p className="msg-error">Wystąpił błąd. Spróbuj ponownie.</p>}
                        </form>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}
