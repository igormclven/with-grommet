"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Heading,
  Layer,
  Meter,
  Notification,
  Paragraph,
  Skeleton,
  Spinner,
  Text,
} from "grommet";
import { Checkmark, FormClose } from "grommet-icons";
import { DemoCard } from "@/components/showcase/demo-card";

// Grommet Layer renderiza un div modal con foco atrapado; estas props añaden
// la semántica de diálogo que el componente no incluye por defecto.
const DIALOG_PROPS = { role: "dialog", "aria-modal": true } as const;

export function FeedbackShowcase() {
  const [layerOpen, setLayerOpen] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(true);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  function closeLayer(confirmed: boolean) {
    setLayerOpen(false);
    if (confirmed) {
      setStatusMessage("Acción confirmada desde la capa modal.");
      setNoticeOpen(true);
    }
  }

  return (
    <Box as="section" id="feedback" gap="medium" aria-labelledby="feedback-title">
      <Box gap="xsmall">
        <Text className="eyebrow" color="brand">
          Feedback y overlays
        </Text>
        <Heading id="feedback-title" level={2} margin="none">
          Layer, Notification, Meter y estados de carga
        </Heading>
        <Paragraph margin="none" fill>
          Overlays accesibles con cierre por Escape, notificaciones descartables, medidores
          etiquetados y esqueletos de carga que respetan la reducción de movimiento.
        </Paragraph>
      </Box>

      <div className="auto-grid auto-grid--wide">
        <DemoCard
          id="layer-demo"
          title="Layer modal"
          description="Abre la capa, prueba Escape o los botones y comprueba cómo se anuncia el resultado."
        >
          <Box direction="row" gap="small" wrap align="center">
            <Button primary label="Abrir capa modal" onClick={() => setLayerOpen(true)} />
            <Button
              label="Ayuda contextual"
              tip="Consejo de Grommet: usa tab para recorrer los controles."
            />
          </Box>
          {statusMessage ? (
            <Text as="output" size="small" data-testid="layer-status">
              {statusMessage}
            </Text>
          ) : null}

          {layerOpen ? (
            <Layer
              onEsc={() => closeLayer(false)}
              onClickOutside={() => closeLayer(false)}
              modal
              position="center"
              {...DIALOG_PROPS}
              aria-label="Confirmar acción"
            >
              <Box pad="large" gap="medium" width={{ min: "min(100%, 420px)", max: "520px" }}>
                <Box direction="row" align="center" gap="small">
                  <Checkmark color="brand" aria-hidden="true" />
                  <Heading level={3} margin="none">
                    Confirmar acción
                  </Heading>
                </Box>
                <Paragraph margin="none">
                  Esta capa atrapa el foco, se cierra con Escape y devuelve el foco al botón que la
                  abrió.
                </Paragraph>
                <Box direction="row" gap="small" wrap justify="end">
                  <Button label="Cancelar" onClick={() => closeLayer(false)} />
                  <Button primary label="Confirmar" onClick={() => closeLayer(true)} />
                </Box>
              </Box>
            </Layer>
          ) : null}
        </DemoCard>

        <DemoCard
          id="notifications"
          title="Notification"
          description="Mensajes con estado y acción de cierre; el contenido se anuncia a tecnologías de apoyo."
        >
          <Box gap="small">
            {noticeOpen ? (
              <Notification
                status="normal"
                title="Todo listo"
                message={
                  statusMessage ?? "El tema y el registro SSR están funcionando correctamente."
                }
                onClose={() => setNoticeOpen(false)}
              />
            ) : (
              <Button
                label="Mostrar notificación"
                onClick={() => setNoticeOpen(true)}
                alignSelf="start"
              />
            )}
            <Notification
              status="warning"
              title="Aviso de ejemplo"
              message="Las notificaciones inline no bloquean la interacción."
              onClose={() => undefined}
            />
            <Notification
              status="critical"
              title="Error simulado"
              message="Así se ve un estado crítico dentro de una demo."
              onClose={() => undefined}
            />
          </Box>
        </DemoCard>

        <DemoCard
          id="meters"
          title="Meter"
          description="Medidores de barra y círculo con texto alternativo accesible."
        >
          <Box gap="medium">
            <Box gap="xsmall">
              <Text size="small">Cobertura de la galería</Text>
              <Meter
                values={[{ value: 68, label: "Cobertura de la galería" }]}
                a11yTitle="Cobertura de la galería: 68%"
                thickness="medium"
              />
            </Box>
            <Box direction="row" align="center" gap="medium" wrap>
              <Meter
                type="circle"
                size="small"
                values={[{ value: 82, label: "Avance del tema" }]}
                a11yTitle="Avance del tema: 82%"
              />
              <Box gap="xxsmall">
                <Text size="small" weight="bold">
                  Avance del tema
                </Text>
                <Text size="small">82 de 100 puntos configurados.</Text>
              </Box>
            </Box>
          </Box>
        </DemoCard>

        <DemoCard
          id="loading"
          title="Spinner y Skeleton"
          description="Estados de carga listos para usar dentro de Suspense o mientras llegan datos."
        >
          <Box direction="row" align="center" gap="small" wrap>
            <Spinner size="small" a11yTitle="Cargando vista previa" />
            <Text size="small">Cargando vista previa…</Text>
          </Box>
          <Box gap="xsmall" aria-hidden="true">
            <Skeleton height="20px" width="65%" />
            <Skeleton height="16px" width="90%" />
            <Skeleton height="36px" width="140px" />
          </Box>
          <Box direction="row" gap="xsmall" wrap>
            <Button
              icon={<FormClose aria-hidden="true" />}
              label="Cerrar ejemplo"
              size="small"
              onClick={() => setStatusMessage("Botón de ejemplo pulsado.")}
            />
          </Box>
        </DemoCard>
      </div>
    </Box>
  );
}
