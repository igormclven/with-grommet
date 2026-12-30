"use client";

import { Box, Button, CheckBox, Heading, Notification, RadioButtonGroup, Text } from "grommet";
import { Refresh } from "grommet-icons";
import { useTheme } from "@/lib/theme-context";
import {
  ACCENTS,
  DENSITIES,
  RADII,
  THEME_MODES,
  THEME_MODE_LABELS,
  type AccentId,
  type DensityId,
  type RadiusId,
  type ThemeMode,
} from "@/lib/theme-settings";

export function PlaygroundControls() {
  const { settings, storageStatus, updateSettings, resetSettings } = useTheme();

  return (
    <Box gap="medium" data-testid="playground-controls">
      <Box gap="xsmall">
        <Heading level={2} margin="none" size="small">
          Controles del tema
        </Heading>
        <Text size="small">
          Los cambios se aplican al instante en todas las rutas y se guardan en este navegador.
        </Text>
      </Box>

      {storageStatus === "unavailable" ? (
        <Notification
          status="warning"
          title="Almacenamiento no disponible"
          message="Los cambios funcionan en memoria, pero no se guardarán al recargar la página."
          onClose={() => undefined}
        />
      ) : (
        <Text size="xsmall" data-testid="storage-status">
          {storageStatus === "saved"
            ? "Preferencias guardadas en localStorage."
            : "Restaurando preferencias guardadas…"}
        </Text>
      )}

      <fieldset className="control-group">
        <legend>Modo de color</legend>
        <RadioButtonGroup
          name="theme-mode"
          options={THEME_MODES.map((mode) => ({
            label: THEME_MODE_LABELS[mode],
            value: mode,
          }))}
          value={settings.mode}
          onChange={(event) => updateSettings({ mode: event.target.value as ThemeMode })}
        />
      </fieldset>

      <fieldset className="control-group">
        <legend>Paleta de acento</legend>
        <RadioButtonGroup
          name="theme-accent"
          options={ACCENTS.map((accent) => ({
            label: accent.label,
            value: accent.id,
          }))}
          value={settings.accent}
          onChange={(event) => updateSettings({ accent: event.target.value as AccentId })}
        />
      </fieldset>

      <fieldset className="control-group">
        <legend>Densidad</legend>
        <RadioButtonGroup
          name="theme-density"
          options={DENSITIES.map((density) => ({
            label: density.label,
            value: density.id,
          }))}
          value={settings.density}
          onChange={(event) => updateSettings({ density: event.target.value as DensityId })}
        />
      </fieldset>

      <fieldset className="control-group">
        <legend>Radio de bordes</legend>
        <RadioButtonGroup
          name="theme-radius"
          options={RADII.map((radius) => ({
            label: radius.label,
            value: radius.id,
          }))}
          value={settings.radius}
          onChange={(event) => updateSettings({ radius: event.target.value as RadiusId })}
        />
      </fieldset>

      <Box gap="small">
        <CheckBox
          label="Reducir animaciones"
          checked={settings.reduceMotion}
          onChange={(event) => updateSettings({ reduceMotion: event.target.checked })}
        />
        <Text size="xsmall">
          También se respeta la preferencia del sistema <code>prefers-reduced-motion</code>.
        </Text>
      </Box>

      <Box direction="row" gap="small" wrap align="center">
        <Button icon={<Refresh aria-hidden="true" />} label="Restablecer" onClick={resetSettings} />
        <Text size="xsmall">
          Valores por defecto: tema del sistema, Violeta, Cómoda, radio Medio y movimiento activo.
        </Text>
      </Box>
    </Box>
  );
}
