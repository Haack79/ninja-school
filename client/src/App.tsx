import { Routes, Route } from "react-router-dom";

import { Missions } from "@/pages/Missions";
import { Home } from "@/pages/Home";
import { Layout } from "@/layouts/Layout";
import { Contact } from "@/pages/Contact";
import { SignIn } from "@/pages/SignIn";
import { SignUp } from "@/pages/SignUp";

function ShiftRounds(){
    return (
        <main>
        <h1> Rack R-07 </h1>
        <label>
            <input type="checkbox" />
            Rack temperature
        </label>
        <label>
            <input type="checkbox" />
            UPS status
        </label>
        <label>
            <input type="checkbox" />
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