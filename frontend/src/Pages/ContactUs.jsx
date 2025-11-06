import React, { useState } from "react";
import Hero from '../ContactComponents/Hero';
import FAQ from '../ContactComponents/FAQ';
import GetTouch from '../ContactComponents/GetTouch';

const ContactUs = () => {
    return (
        <div>
            <section className="relative overflow-hidden">
                <Hero />
                <FAQ />
                <GetTouch />
            </section>
        </div>

    );
};

export default ContactUs;