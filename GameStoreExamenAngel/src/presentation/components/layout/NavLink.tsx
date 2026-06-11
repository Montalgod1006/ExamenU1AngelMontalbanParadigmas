import { Link } from "react-router";

interface Props {
  icon?: React.ReactNode; 
  text?: string;
  active?: boolean;
  to: string;
}

export const NavLink = ({ icon, text, active = false, to }: Props) => {
  return (
    <Link
      to={to}
      className={`flex items-center px-3 py-2 rounded-md text-sm
                ${
                  active
                    ? "bg-emerald-700 text-white"
                    : "text-blue-100 hover:bg-emerald-300"
                }`}
    >
        {icon} <span>{text}</span>
    </Link>
  );
};
