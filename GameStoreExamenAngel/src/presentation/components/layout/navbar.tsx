import { BookCopyIcon, Home, Menu, X } from "lucide-react";
import { NavLink } from "./NavLink";
import { useState } from "react";
import { MobileNavLink } from "./MobileNavLink";



export const NavBar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    console.log({ isMenuOpen });
     };

    return(
        <nav className="bg-blue-400">
            <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          {/*Inicio de Logo y Titulo */}
          <div className="flex items-center">
            <span className="font-bold text-xl">GameStore</span>
          </div>
          {/* Fin Logo y Titulo */}
    
          {/*Inicio Navegación en escritorio */}
          <div className="hidden md:flex items-center space-x-4 ">
                <NavLink icon={<Home size={18} />} text="Inicio" to="/" active/>
                <NavLink icon={<BookCopyIcon size={18} />} text="Catalogo" to="/catalog"/>
          </div>
          {/* Fin Navegación */}
          {/* Inicio Botón menu móvil */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-white hover:text-blue-200 focus:outline-none"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
          {/* Fin Botón menu móvil */}
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                <MobileNavLink icon={<Home size={18} />} text="Inicio" to="/" active/>
                <MobileNavLink icon={<BookCopyIcon size={18} />} text="Catalogo" to="/catalog"/>
          </div>
        </div>
      )}
        </nav>
    );
}