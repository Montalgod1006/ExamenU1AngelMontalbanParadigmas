
export const HomePage = () =>{
    return (
        <div className="p-4">
            <h1 className="text-3xl text-blue-400 mb-4">
                Página de Inicio 
            </h1>
            {/* Cards de estadisticas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div className="bg-amber-100 text-blue-800 rounded-3xl">Juegos disponibles = 120</div>
                <div className="bg-amber-100 rounded-3xl">Ofertas Activas = 15</div>
            </div>
        </div>
    )
}