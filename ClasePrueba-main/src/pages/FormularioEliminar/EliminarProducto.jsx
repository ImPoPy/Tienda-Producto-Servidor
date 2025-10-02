import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Alert,
  Card,
} from "react-bootstrap";
import { eliminarProducto } from "./ProductoServicio";

export default function EliminarProducto() {
  const [productoId, setProductoId] = useState("");
  const [mensaje, setMensaje] = useState(null);
  const [eliminando, setEliminando] = useState(false);

  async function eliminar() {
    if (!productoId.trim()) {
      setMensaje({ tipo: "danger", texto: "Por favor ingresa un ID válido." });
      return;
    }

    setEliminando(true);
    setMensaje(null);

    try {
      await eliminarProducto(productoId.trim());
      setMensaje({ tipo: "success", texto: "Producto eliminado correctamente." });
      setProductoId("");
    } catch (e) {
      setMensaje({
        tipo: "danger",
        texto: e.message || "Ocurrió un error al eliminar el producto.",
      });
    } finally {
      setEliminando(false);
    }
  }

  return (
    <Container className="py-4">
      {/* Encabezado */}
      <Row className="mb-4">
        <Col>
          <h2 className="mb-1">Eliminar producto</h2> {/* Aquí quité text-primary */}
          <p className="text-muted">
            Ingresa el <strong>ID</strong> del producto que deseas eliminar.
          </p>
        </Col>
      </Row>

      {/* Formulario */}
      <Row>
        <Col md={8} lg={6}>
          <Card className="shadow-sm">
            <Card.Body>
              <Form onSubmit={(e) => e.preventDefault()}>
                <Form.Group controlId="productoId" className="mb-3">
                  <Form.Label>ID del producto</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Ej: 123"
                    value={productoId}
                    onChange={(e) => setProductoId(e.target.value)}
                    disabled={eliminando}
                  />
                </Form.Group>

                <Button
                  variant="primary"
                  onClick={eliminar}
                  disabled={eliminando}
                  className="w-100"
                >
                  {eliminando ? "Eliminando..." : "Eliminar"}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Mensaje de alerta */}
      {mensaje && (
        <Row className="mt-3">
          <Col md={8} lg={6}>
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
    </Container>
  );
}
