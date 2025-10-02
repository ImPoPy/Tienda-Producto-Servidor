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
import { obtenerProducto, guardarProducto } from "./ProductoServicio";

export default function ModificarProducto() {
  const [productoId, setProductoId] = useState("");
  const [mensaje, setMensaje] = useState(null);
  const [guardando, setGuardando] = useState(false);

  const [formulario, setFormulario] = useState({
    nombre: "",
    precio: "",
    disponible: true,
    descripcion: "",
  });

  function limpiarFormulario() {
    setFormulario({ nombre: "", precio: "", disponible: true, descripcion: "" });
    setMensaje(null);
  }

  function limpiarTodo() {
    limpiarFormulario();
    setProductoId("");
  }

  async function buscarProducto(e) {
    e.preventDefault();
    setMensaje(null);
    if (!productoId.trim()) {
      setMensaje({ tipo: "warning", texto: "Por favor ingresa un ID válido." });
      return;
    }

    try {
      const data = await obtenerProducto(productoId.trim());
      setFormulario(data);
    } catch (error) {
      setMensaje({ tipo: "danger", texto: error.message || "No se encontró el producto." });
      limpiarFormulario();
    }
  }

  async function guardarProductoModificado(e) {
    e.preventDefault();
    setGuardando(true);
    setMensaje(null);

    try {
      await guardarProducto(productoId.trim(), formulario);
      setMensaje({ tipo: "success", texto: "Producto guardado correctamente." });
      limpiarTodo();
    } catch (error) {
      setMensaje({ tipo: "danger", texto: error.message || "Error al guardar el producto." });
    } finally {
      setGuardando(false);
    }
  }

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h2 className="mb-1">Modificar producto</h2>
          <p className="text-muted">
            Ingresa el ID del producto para buscar y modificar sus datos.
          </p>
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
              {/* Buscar producto */}
              <Form onSubmit={buscarProducto} className="mb-4">
                <Form.Group controlId="productoId">
                  <Form.Label>ID del producto</Form.Label>
                  <Row className="g-2">
                    <Col xs={8}>
                      <Form.Control
                        type="text"
                        placeholder="Ej: 1234"
                        value={productoId}
                        onChange={(e) => setProductoId(e.target.value)}
                      />
                    </Col>
                    <Col xs={4}>
                      <Button type="submit" disabled={!productoId.trim()}>
                        Buscar
                      </Button>
                    </Col>
                  </Row>
                </Form.Group>
              </Form>

              {/* Formulario para modificar */}
              <Form onSubmit={guardarProductoModificado}>
                <h5 className="mb-3 text-primary">Detalles del producto</h5>

                <Row className="mb-3">
                  <Form.Group as={Col} md={6} controlId="nombre">
                    <Form.Label>Nombre del producto</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Ej: Teclado mecánico RGB"
                      value={formulario.nombre}
                      onChange={(e) =>
                        setFormulario({ ...formulario, nombre: e.target.value })
                      }
                      required
                      disabled={!productoId.trim()}
                    />
                  </Form.Group>

                  <Form.Group as={Col} md={6} controlId="precio">
                    <Form.Label>Precio ($)</Form.Label>
                    <Form.Control
                      type="number"
                      inputMode="decimal"
                      step="0.01"
                      min="0"
                      placeholder="Ej: 49.99"
                      value={formulario.precio}
                      onChange={(e) =>
                        setFormulario({ ...formulario, precio: e.target.value })
                      }
                      required
                      disabled={!productoId.trim()}
                    />
                  </Form.Group>
                </Row>

                <h5 className="mb-3 text-primary">Información adicional</h5>

                <Row className="mb-3">
                  <Form.Group as={Col} md={6} controlId="disponible">
                    <Form.Check
                      type="switch"
                      label="¿Está disponible?"
                      checked={formulario.disponible}
                      onChange={(e) =>
                        setFormulario({ ...formulario, disponible: e.target.checked })
                      }
                      disabled={!productoId.trim()}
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
                        setFormulario({ ...formulario, descripcion: e.target.value })
                      }
                      disabled={!productoId.trim()}
                    />
                  </Form.Group>
                </Row>

                <div className="d-flex gap-2 mt-4">
                  <Button
                    type="submit"
                    disabled={guardando || !productoId.trim()}
                  >
                    {guardando ? "Guardando..." : "Guardar cambios"}
                  </Button>
                  <Button
                    variant="outline-secondary"
                    type="button"
                    onClick={limpiarTodo}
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
