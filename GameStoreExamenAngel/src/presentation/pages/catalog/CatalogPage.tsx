import { useState } from "react"
import { Tarjeta } from "../../components";
import { PersonStanding, Plus } from "lucide-react";


export const CatalogPage = () => {
    const  cartCount = useState(0);
    const  totalSpent = useState(0);
    const  {showCart} = useState(false);
    return (
    <nav className="bg-blue-400">
        <div className="items-center space-x-4">
            <Tarjeta title="Persona 5" genre="jrpg" price={60.00} available icon={<PersonStanding size={60}/>}/>
            <Tarjeta title="Cyberpunk 2077" genre="rpg" price={30.99} available/>
            <Tarjeta title="The elder scrolls IV: Oblivion" genre="rpg" price={9.99} available = {false}/>
        </div>
        <div className="md:hidden flex items-center">
        <button className="text-white hover:text-blue-200 focus:outline-none bg-green-400">
            <Plus/>
        </button>
        </div>
    </nav>
    );
}
