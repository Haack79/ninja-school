import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import { Missions } from "@/pages/Missions";
import { Home } from "@/pages/Home";
import { Layout } from "@/layouts/Layout";
import { Contact } from "@/pages/Contact";
import { SignIn } from "@/pages/SignIn";
import { SignUp } from "@/pages/SignUp";

function ShiftRounds(){
    const [upsChecked, setUpsChecked] = useState(false);
    const [rackTemperature, setRackTempurature] = useState(false)
    const [networkLink, setNetworkLink] = useState(false);
    const [observation, setObservation] = useState("");
    const completedCount = Number(upsChecked) + Number(rackTemperature) + Number(networkLink)
    return (        
        <main>
        <h1> Rack R-07 </h1>
        <p>{completedCount} of 3 complete</p>
        <label>
            Observation
            <textarea
                value={observation}
                onChange={(event) => setObservation(event.currentTarget.value)}
            />
        </label>
            <label>
            <input type="checkbox" 
                   checked={rackTemperature}
                   onChange={(event) => setRackTempurature(event.currentTarget.checked)}
                    />
            Rack temperature
        </label>
        <label>
            <input type="checkbox" 
                   checked={upsChecked}
                   onChange={(event) => setUpsChecked(event.currentTarget.checked)}
                   />
            UPS status
        </label>
        <label>
            <input type="checkbox" 
                   checked={networkLink}
                   onChange={(event) => setNetworkLink(event.currentTarget.checked)}/>
            Network link
        </label>
        </main>
    )
}

function App() {
    return (
        <Routes>
            <Route path="shift-rounds" element={<ShiftRounds />} />
            <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="missions" element={<Missions />} />
                <Route path="contact" element={<Contact />} />
                <Route path="signup" element={<SignUp />} />
                <Route path="signin" element={<SignIn />} />
            </Route>
        </Routes>
    );
}

export default App;