import { Container, Row, Col, Form, Button, Alert, Table, Spinner } from "react-bootstrap";
import { listarProductos } from "./ProductoServicio";
import { useEffect, useState } from "react";

export default function ListarProducto() {
  const [productos, setProductos] = useState([]);
  const [mensaje, setMensaje] = useState(null);
  const [cargando, setCargando] = useState(false);

  async function listar() {
    try {
      setCargando(true);
      const data = await listarProductos();
      setProductos(data);
      setMensaje(null);
    } catch (e) {
      setMensaje({ tipo: "danger", texto: e?.message || "Error al cargar productos." });
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    listar();
  }, []);

  return (
    <Container className="py-4">
      {/* Encabezado */}
      <Row className="mb-4">
        <Col>
          <h2 className="text-dark mb-1">Listado de productos</h2>
          <p className="text-muted">Aquí puedes ver y administrar los productos disponibles.</p>
        </Col>
      </Row>

      {/* Alertas */}
      {mensaje && (
        <Row>
          <Col>
            <Alert
              variant={mensaje.tipo}
              onClose={() => setMensaje(null)}
              dismissible
              className="py-2"
            >
              {mensaje.texto}
            </Alert>
          </Col>
        </Row>
      )}

      {/* Spinner centrado */}
      {cargando && (
        <div className="d-flex justify-content-center my-4">
          <Spinner animation="border" role="status" variant="primary">
            <span className="visually-hidden">Cargando...</span>
          </Spinner>
        </div>
      )}

      {/* Tabla */}
      {!cargando && productos.length > 0 && (
        <Table striped hover responsive>
          <thead>
            <tr>
              <th>No</th>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Disponible</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((producto, index) => (
              <tr key={producto.id || index}>
                <td>{index + 1}</td>
                <td>{producto.nombre}</td>
                <td>${parseFloat(producto.precio).toFixed(2)}</td>
                <td>{producto.disponible ? "Sí" : "No"}</td>
                <td>
                  <Button size="sm" variant="outline-primary" className="me-2">
                    Modificar
                  </Button>
                  <Button size="sm" variant="outline-danger">
                    Eliminar
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      {/* Mensaje cuando no hay productos */}
      {!cargando && productos.length === 0 && !mensaje && (
        <p className="text-center text-muted">No hay productos para mostrar.</p>
      )}
    </Container>
  );
}
