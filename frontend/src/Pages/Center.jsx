import React, { useState } from "react";
import Hero from '../CenterComponents/Hero';
import Centers from '../CenterComponents/MainCenters';
import LetsTouch from '../MainComponents/LetsTouch';

const Center = () => {
    return (
        <div>
            <section className="relative overflow-hidden">
                <Hero />
                <Centers />
                <LetsTouch />
            </section>
        </div>

    );
};

export default Center ;