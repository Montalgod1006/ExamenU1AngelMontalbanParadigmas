import { Route, Routes } from "react-router";
import { NavBar } from "../presentation/components";
import { CatalogPage } from "../presentation/pages/catalog/CatalogPage";
import { HomePage } from "../presentation/pages/home/HomePage";

export const AppRouter = () => {
    return(
        <div className="min-h-screen bg-white">
            <NavBar/>
            <Routes>
                <Route path="/" element={<HomePage/>}/>
                <Route path="/catalog" element={<CatalogPage/>}/>
            </Routes>
            
        </div>
    );
}