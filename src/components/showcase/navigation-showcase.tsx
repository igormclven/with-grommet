"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionPanel,
  Box,
  Button,
  Heading,
  Menu,
  Paragraph,
  Stepper,
  Tab,
  Tabs,
  Text,
} from "grommet";
import { Add, Checkmark, FormNext, FormPrevious } from "grommet-icons";
import { DemoCard } from "@/components/showcase/demo-card";

const FLOW_STEPS = [
  { id: "brief", title: "Brief", description: "Objetivo y alcance" },
  { id: "theme", title: "Tema", description: "Tokens y paleta" },
  { id: "review", title: "Revisión", description: "Pruebas y entrega" },
] as const;

export function NavigationShowcase() {
  const [clicks, setClicks] = useState(0);
  const [lastAction, setLastAction] = useState("Ninguna acción ejecutada todavía.");
  const [stepIndex, setStepIndex] = useState(0);

  const currentStep = FLOW_STEPS[stepIndex];
  const steps = FLOW_STEPS.map((step, index) => ({
    id: step.id,
    title: step.title,
    description: step.description,
    status: index < stepIndex ? ("completed" as const) : undefined,
  }));

  return (
    <Box as="section" id="navegacion" gap="medium" aria-labelledby="navigation-title">
      <Box gap="xsmall">
        <Text className="eyebrow" color="brand">
          Navegación y flujos
        </Text>
        <Heading id="navigation-title" level={2} margin="none">
          Botones, Menu, Tabs, Accordion y Stepper
        </Heading>
        <Paragraph margin="none" fill>
          Componentes interactivos con navegación por teclado, estados activos y estructura
          semántica.
        </Paragraph>
      </Box>

      <div className="auto-grid auto-grid--wide">
        <DemoCard
          id="buttons-menu"
          title="Botones y Menu"
          description="Variantes de Button y un menú desplegable con acciones."
        >
          <Box direction="row" gap="small" wrap align="center">
            <Button
              primary
              label="Acción principal"
              onClick={() => setClicks((value) => value + 1)}
            />
            <Button label="Secundaria" onClick={() => setClicks((value) => value + 1)} />
            <Button disabled label="Deshabilitada" />
            <Button
              a11yTitle="Añadir elemento"
              icon={<Add aria-hidden="true" />}
              onClick={() => setClicks((value) => value + 1)}
            />
          </Box>
          <Text size="small" data-testid="click-count">
            Clics registrados: {clicks}
          </Text>
          <Box direction="row" align="center" gap="small" wrap>
            <Menu
              label="Acciones"
              items={[
                {
                  label: "Exportar CSV",
                  onClick: () => setLastAction("Exportación CSV preparada."),
                },
                {
                  label: "Duplicar proyecto",
                  onClick: () => setLastAction("Proyecto duplicado."),
                },
                {
                  label: "Archivar",
                  onClick: () => setLastAction("Proyecto archivado."),
                },
              ]}
            />
            <Text as="output" size="small" data-testid="menu-status">
              {lastAction}
            </Text>
          </Box>
        </DemoCard>

        <DemoCard
          id="tabs-demo"
          title="Tabs"
          description="Pestañas con paneles asociados y navegación con las flechas del teclado."
        >
          <Tabs>
            <Tab title="Resumen">
              <Box pad={{ vertical: "small" }} gap="xsmall">
                <Text weight="bold">Un tema para toda la aplicación</Text>
                <Text size="small">
                  El provider global aplica el tema a cada ruta y conserva las preferencias en
                  localStorage.
                </Text>
              </Box>
            </Tab>
            <Tab title="Teclado">
              <Box pad={{ vertical: "small" }} gap="xsmall">
                <Text weight="bold">Foco visible y navegación completa</Text>
                <Text size="small">
                  Usa Tab para entrar en la lista de pestañas y las flechas izquierda y derecha para
                  cambiar de panel.
                </Text>
              </Box>
            </Tab>
            <Tab title="SSR">
              <Box pad={{ vertical: "small" }} gap="xsmall">
                <Text weight="bold">Estilos en el HTML inicial</Text>
                <Text size="small">
                  styled-components recoge las reglas de Grommet durante el render de servidor y las
                  inyecta con useServerInsertedHTML.
                </Text>
              </Box>
            </Tab>
          </Tabs>
        </DemoCard>

        <DemoCard
          id="accordion-demo"
          title="Accordion"
          description="Paneles expandibles con encabezados semánticos y estado controlado por Grommet."
        >
          <Accordion multiple>
            <AccordionPanel label="¿Qué incluye este laboratorio?">
              <Box pad={{ bottom: "small" }}>
                <Text size="small">
                  Galería de componentes, playground de tema y explorador de datos, todo con
                  componentes reales de Grommet.
                </Text>
              </Box>
            </AccordionPanel>
            <AccordionPanel label="¿Cómo se sirve el CSS en App Router?">
              <Box pad={{ bottom: "small" }}>
                <Text size="small">
                  El registro cliente usa ServerStyleSheet y useServerInsertedHTML para incluir los
                  estilos en el HTML de cada flush, también dentro de Suspense.
                </Text>
              </Box>
            </AccordionPanel>
            <AccordionPanel label="¿Se puede cambiar el tema sin recargar?">
              <Box pad={{ bottom: "small" }}>
                <Text size="small">
                  Sí. El playground actualiza el tema en memoria, lo aplica a todos los componentes
                  y lo persiste en localStorage.
                </Text>
              </Box>
            </AccordionPanel>
          </Accordion>
        </DemoCard>

        <DemoCard
          id="stepper-demo"
          title="Stepper"
          description="Flujo de tres pasos con estado actual, pasos completados y navegación anterior/siguiente."
        >
          <Box gap="small">
            <Stepper
              steps={steps}
              currentStep={currentStep.id}
              clickableSteps
              onStepClick={(stepId) => {
                const nextIndex = FLOW_STEPS.findIndex((step) => step.id === stepId);
                if (nextIndex >= 0) setStepIndex(nextIndex);
              }}
              aria-label="Progreso del flujo"
            />
            <Box
              background="background-contrast"
              round="medium"
              pad="small"
              gap="xxsmall"
              aria-live="polite"
            >
              <Box direction="row" align="center" gap="xsmall">
                <Checkmark size="small" color="brand" aria-hidden="true" />
                <Text weight="bold" size="small" data-testid="stepper-current">
                  Paso {stepIndex + 1} de {FLOW_STEPS.length}: {currentStep.title}
                </Text>
              </Box>
              <Text size="small">{currentStep.description}</Text>
            </Box>
            <Box direction="row" gap="small" wrap>
              <Button
                label="Anterior"
                icon={<FormPrevious aria-hidden="true" />}
                disabled={stepIndex === 0}
                onClick={() => setStepIndex((index) => Math.max(0, index - 1))}
              />
              <Button
                label="Siguiente"
                icon={<FormNext aria-hidden="true" />}
                reverse
                primary
                disabled={stepIndex === FLOW_STEPS.length - 1}
                onClick={() => setStepIndex((index) => Math.min(FLOW_STEPS.length - 1, index + 1))}
              />
            </Box>
          </Box>
        </DemoCard>
      </div>
    </Box>
  );
}
