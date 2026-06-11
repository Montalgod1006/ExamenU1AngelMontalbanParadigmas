interface Props {
  title: string;
  genre: string;
  price: number;
  available: boolean;
  icon?: React.ReactNode;
}
export const Tarjeta = ({ title, genre, price, available, icon }: Props) => {
  return (
    <div className="bg-white  rounded-lg shadow-md p-4 flex flex-row items-center justify-start">
      <div className="flex flex-row items-center justify-center gap-2">
        <div >
          <h2 className="text-lg font-bold text-blue-950">{title}</h2>
          <h3 className="text-lg  text-gray-400">{genre}</h3>
          <h3 className="text-lg  text-cyan-500">{price}</h3>
          <h3
            className={`text-lg font-bold ${
              available ? "text-green-600" : "text-red-600"
            }`}
            >
            {available ? "Disponible" : "Agotado"}
          </h3>
        </div>
        {icon && <span className="text-green-950">{icon}</span>}
      </div>
    </div>
  );
}
