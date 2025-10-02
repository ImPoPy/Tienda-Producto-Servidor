import { Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";

export default function Sidebar({ onNavigate }) {
  const linkClass = ({ isActive }) =>
    "nav-link py-2 px-3 rounded" +
    (isActive ? " active fw-semibold bg-white text-primary" : " text-dark");

  return (
    <Nav
      className="flex-column p-3"
      style={{ backgroundColor: "#f4f0fa", minHeight: "100%" }}
    >
      <h5 className="mb-4 text-primary fw-bold">Gestión de productos</h5>

      <Nav.Link as={NavLink} to="/agregar-producto" className={linkClass} style={{ color: "#000000ff" }}>
        Agregar producto
      </Nav.Link>
      <Nav.Link as={NavLink} to="/modificar-producto" className={linkClass} style={{ color: "#000000ff" }}>
        Modificar producto
      </Nav.Link>
      <Nav.Link as={NavLink} to="/eliminar-producto" className={linkClass}style={{ color: "#000000ff" }}>
        Eliminar producto
      </Nav.Link>
      <Nav.Link as={NavLink} to="/listar-productos" className={linkClass}style={{ color: "#000000ff" }}>
        Listar productos
      </Nav.Link>
    </Nav>
  );
}

