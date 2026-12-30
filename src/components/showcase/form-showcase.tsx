"use client";

import { useState } from "react";
import {
  Box,
  Button,
  CheckBox,
  DateInput,
  Form,
  FormField,
  Heading,
  MaskedInput,
  Paragraph,
  RangeInput,
  Select,
  Text,
  TextArea,
  TextInput,
} from "grommet";
import { DemoCard } from "@/components/showcase/demo-card";

const ROLES = ["Producto", "Diseño", "Ingeniería", "Investigación"];

interface DemoFormValues {
  name: string;
  email: string;
  role: string;
  message: string;
  phone: string;
  startDate: string;
  satisfaction: number;
  updates: boolean;
}

const INITIAL_VALUES: DemoFormValues = {
  name: "",
  email: "",
  role: "",
  message: "",
  phone: "",
  startDate: "",
  satisfaction: 70,
  updates: false,
};

function validateName(value: unknown) {
  const text = String(value ?? "").trim();
  if (!text) return "Escribe tu nombre.";
  if (text.length < 2) return "El nombre es demasiado corto.";
  return undefined;
}

function validateEmail(value: unknown) {
  const text = String(value ?? "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) {
    return "Introduce un correo válido.";
  }
  return undefined;
}

function validateRole(value: unknown) {
  return value ? undefined : "Selecciona un rol.";
}

function validateMessage(value: unknown) {
  const text = String(value ?? "").trim();
  return text.length >= 10 ? undefined : "Cuenta un poco más (mínimo 10 caracteres).";
}

export function FormShowcase() {
  const [data, setData] = useState<DemoFormValues>(INITIAL_VALUES);
  const [submitted, setSubmitted] = useState<DemoFormValues | null>(null);

  return (
    <Box as="section" id="formularios" gap="medium" aria-labelledby="forms-title">
      <Box gap="xsmall">
        <Text className="eyebrow" color="brand">
          Formularios
        </Text>
        <Heading id="forms-title" level={2} margin="none">
          Form y FormField con validación
        </Heading>
        <Paragraph margin="none" fill>
          Grommet conecta los controles al contexto de <code>Form</code>, muestra errores accesibles
          y reúne todos los valores al enviar. Las etiquetas y mensajes están en español.
        </Paragraph>
      </Box>

      <div className="two-column">
        <DemoCard
          id="form-demo"
          title="Solicitud de ejemplo"
          description="Completa los campos y pulsa Enviar solicitud. La validación se ejecuta al enviar."
        >
          <Form
            value={data}
            onChange={(nextValue) => {
              setData(nextValue as unknown as DemoFormValues);
              if (submitted) setSubmitted(null);
            }}
            onSubmit={({ value }) => {
              setSubmitted(value as unknown as DemoFormValues);
            }}
            onReset={() => {
              setData(INITIAL_VALUES);
              setSubmitted(null);
            }}
            validate="submit"
          >
            <FormField label="Nombre" name="name" htmlFor="form-name" validate={validateName}>
              <TextInput id="form-name" name="name" placeholder="Ada Lovelace" />
            </FormField>

            <FormField label="Correo" name="email" htmlFor="form-email" validate={validateEmail}>
              <TextInput id="form-email" name="email" type="email" placeholder="ada@ejemplo.com" />
            </FormField>

            <FormField label="Rol" name="role" htmlFor="form-role" validate={validateRole}>
              <Select id="form-role" name="role" placeholder="Selecciona un rol" options={ROLES} />
            </FormField>

            <FormField
              label="Mensaje"
              name="message"
              htmlFor="form-message"
              validate={validateMessage}
            >
              <TextArea
                id="form-message"
                name="message"
                placeholder="¿En qué estás trabajando?"
                rows={3}
              />
            </FormField>

            <FormField label="Teléfono (opcional)" name="phone" htmlFor="form-phone">
              <MaskedInput
                id="form-phone"
                name="phone"
                placeholder="(000) 000-0000"
                mask={[
                  { fixed: "(" },
                  { length: 3, regexp: /^[0-9]{1,3}$/, placeholder: "000" },
                  { fixed: ")" },
                  { fixed: " " },
                  { length: 3, regexp: /^[0-9]{1,3}$/, placeholder: "000" },
                  { fixed: "-" },
                  { length: 4, regexp: /^[0-9]{1,4}$/, placeholder: "0000" },
                ]}
              />
            </FormField>

            <FormField label="Fecha de inicio (opcional)" name="startDate" htmlFor="form-date">
              <DateInput
                id="form-date"
                name="startDate"
                format="dd/mm/yyyy"
                placeholder="dd/mm/aaaa"
              />
            </FormField>

            <FormField label="Satisfacción inicial" name="satisfaction" htmlFor="form-satisfaction">
              <RangeInput id="form-satisfaction" name="satisfaction" min={0} max={100} step={5} />
            </FormField>

            <FormField label="Novedades" name="updates">
              <CheckBox name="updates" label="Quiero recibir novedades del laboratorio" />
            </FormField>

            <Box direction="row" gap="small" wrap margin={{ top: "small" }}>
              <Button type="submit" primary label="Enviar solicitud" />
              <Button type="reset" label="Limpiar" />
            </Box>
          </Form>

          {submitted ? (
            <Box
              background="background-contrast"
              round="medium"
              pad="medium"
              gap="xsmall"
              data-testid="form-result"
              as="output"
            >
              <Heading level={4} margin="none">
                Solicitud registrada
              </Heading>
              <Text size="small">
                <strong>Nombre:</strong> {submitted.name}
              </Text>
              <Text size="small">
                <strong>Correo:</strong> {submitted.email}
              </Text>
              <Text size="small">
                <strong>Rol:</strong> {submitted.role}
              </Text>
              <Text size="small">
                <strong>Satisfacción:</strong> {submitted.satisfaction}%
              </Text>
              <Text size="small">
                <strong>Novedades:</strong> {submitted.updates ? "Sí" : "No"}
              </Text>
            </Box>
          ) : null}
        </DemoCard>

        <DemoCard
          id="form-notes"
          title="Lo que demuestra este formulario"
          description="Controles nativos con nombres accesibles y validación integrada."
        >
          <Box gap="small">
            {[
              ["TextInput y TextArea", "Campos de texto con etiquetas enlazadas mediante htmlFor."],
              ["Select", "Desplegable con opciones y validación de selección obligatoria."],
              ["MaskedInput", "Máscara de teléfono con formato (000) 000-0000."],
              ["DateInput", "Selector de fecha con formato dd/mm/yyyy."],
              ["RangeInput", "Valor numérico entre 0 y 100 con pasos de 5."],
              ["CheckBox", "Booleano opcional dentro del contexto de Form."],
            ].map(([title, description]) => (
              <Box key={title} gap="xxsmall">
                <Text weight="bold" size="small">
                  {title}
                </Text>
                <Text size="small">{description}</Text>
              </Box>
            ))}
          </Box>
          <Text size="xsmall" color="text">
            El resumen de envío solo aparece cuando todos los campos obligatorios superan la
            validación.
          </Text>
        </DemoCard>
      </div>
    </Box>
  );
}
