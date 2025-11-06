import { Link } from "react-router-dom";
import logo from '../assets/Images/GanaaLogo.png';

function Sidebar() {
    return (
        <aside className="bg-primary-green1 text-white w-64 h-screen fixed top-0 left-0 flex flex-col">
            <div className="p-6 mb-4 flex items-center">
                <img src={logo} alt="Logo" className="h-10 w-auto" />
            </div>
            <div className="font-bold text-xl p-6 mb-4">Admin Panel</div>
            <nav className="flex-1">
                <ul>
                    <li>
                        <Link to="/admin/dashboard" className="block px-6 py-3 hover:bg-secondary-green">Dashboard</Link>
                    </li>
                </ul>
            </nav>
            <div className="p-6 mt-auto">
            </div>
        </aside>
    );
}
export default Sidebar;