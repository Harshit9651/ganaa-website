import React, { useState } from "react";
import Hero from '../ServiceComponents/Hero';
import WhatHeal from '../ServiceComponents/WhatHeal';
import HowHeal from '../ServiceComponents/HowHeal';
import LetsTouch from '../MainComponents/LetsTouch';

const Services = () => {
    return (
        <div>
            <main className="relative overflow-hidden">
                <Hero />
                <WhatHeal />
                <HowHeal />
                <LetsTouch />
            </main>
        </div>

    );
};

export default Services;