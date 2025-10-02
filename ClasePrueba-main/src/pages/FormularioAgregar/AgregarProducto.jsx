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
import { crearProducto } from "./ProductoServicio";

export default function AgregarProducto() {
  const [formulario, setFormulario] = useState({
    nombre: "",
    precio: "",
    disponible: true,
    descripcion: "",
  });

  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState(null);

  async function manejarEnvio(e) {
    e.preventDefault();
    setGuardando(true);

    try {
      await crearProducto(formulario);
      setMensaje({ tipo: "success", texto: "Producto creado correctamente." });
      setFormulario({ nombre: "", precio: "", disponible: true, descripcion: "" });
    } catch (e) {
      setMensaje({ tipo: "danger", texto: e?.message || String(e) });
    } finally {
      setGuardando(false);
    }
  }

  function limpiar() {
    setFormulario({ nombre: "", precio: "", disponible: true, descripcion: "" });
    setMensaje(null);
  }

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h2 className="mb-1">Agregar nuevo producto</h2>
          <p className="text-muted">Completa el formulario para registrar un nuevo producto.</p>
        </Col>
      </Row>

      <Row>
        <Col md={10} lg={8}>
          {/* Alerta */}
          {mensaje && (
            <Alert
              variant={mensaje.tipo}
              onClose={() => setMensaje(null)}
              dismissible
              className="py-2"
            >
              {mensaje.texto}
            </Alert>
          )}

          {/* Formulario dentro de Card */}
          <Card className="shadow-sm">
            <Card.Body>
              <Form onSubmit={manejarEnvio}>
                {/* Nombre y Precio */}
                <h5 className="mb-3 text-primary">Detalles del producto</h5>
                <Row className="mb-3">
                  <Form.Group as={Col} md={6} controlId="nombre">
                    <Form.Label>Nombre del producto</Form.Label>
                    <Form.Control
                      type="text"
                      value={formulario.nombre}
                      placeholder="Ej: Teclado mecánico RGB"
                      onChange={(e) =>
                        setFormulario({ ...formulario, nombre: e.target.value })
                      }
                      required
                    />
                  </Form.Group>

                  <Form.Group as={Col} md={6} controlId="precio">
                    <Form.Label>Precio ($)</Form.Label>
                    <Form.Control
                      type="number"
                      inputMode="decimal"
                      step="0.01"
                      min="0"
                      value={formulario.precio}
                      placeholder="Ej: 49.99"
                      onChange={(e) =>
                        setFormulario({ ...formulario, precio: e.target.value })
                      }
                      required
                    />
                  </Form.Group>
                </Row>

                {/* Disponible y Descripción */}
                <h5 className="mb-3 text-primary">Información adicional</h5>
                <Row className="mb-3">
                  <Form.Group as={Col} md={6} controlId="disponible">
                    <Form.Check
                      type="switch"
                      label="¿Está disponible?"
                      checked={formulario.disponible}
                      onChange={(e) =>
                        setFormulario({
                          ...formulario,
                          disponible: e.target.checked,
                        })
                      }
                    />
                  </Form.Group>

                  <Form.Group as={Col} md={6} controlId="descripcion">
                    <Form.Label>Descripción</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={2}
                      placeholder="Ej: Producto con garantía de 1 año..."
                      value={formulario.descripcion}
                      onChange={(e) =>
                        setFormulario({
                          ...formulario,
                          descripcion: e.target.value,
                        })
                      }
                    />
                  </Form.Group>
                </Row>

                {/* Botones */}
                <div className="d-flex gap-2 mt-4">
                  <Button type="submit" disabled={guardando}>
                    {guardando ? "Guardando..." : "Agregar producto"}
                  </Button>
                  <Button
                    variant="outline-secondary"
                    type="button"
                    onClick={limpiar}
                    disabled={guardando}
                  >
                    Limpiar formulario
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
