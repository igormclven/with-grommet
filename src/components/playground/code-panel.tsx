"use client";

import { useEffect, useRef, useState } from "react";
import { Box, Button, Text } from "grommet";
import { Checkmark, Copy } from "grommet-icons";

async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Continúa con el fallback para navegadores sin permiso de portapapeles.
    }
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const copied =
      typeof document.execCommand === "function" ? document.execCommand("copy") : false;
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

export function CodePanel({ code }: { code: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function handleCopy() {
    if (timer.current) clearTimeout(timer.current);
    const ok = await copyToClipboard(code);
    setStatus(ok ? "copied" : "error");
    timer.current = setTimeout(() => setStatus("idle"), 2500);
  }

  const label =
    status === "copied" ? "Copiado" : status === "error" ? "Reintentar copia" : "Copiar snippet";

  return (
    <Box
      background="background-front"
      border={{ color: "border", side: "all", size: "xsmall" }}
      round="large"
      overflow="hidden"
      data-testid="code-panel"
    >
      <Box
        direction="row"
        align="center"
        justify="between"
        gap="small"
        wrap
        pad={{ horizontal: "medium", vertical: "small" }}
        background="background-contrast"
      >
        <Box gap="xxsmall">
          <Text weight="bold" size="small">
            Snippet del tema activo
          </Text>
          <Text size="xsmall">Copia la configuración para usarla en tu propia aplicación.</Text>
        </Box>
        <Box direction="row" align="center" gap="small" wrap>
          <span aria-live="polite" data-testid="copy-status">
            {status === "copied" ? (
              <Box direction="row" align="center" gap="xxsmall">
                <Checkmark size="small" color="status-ok" aria-hidden="true" />
                <Text size="xsmall">Snippet copiado al portapapeles.</Text>
              </Box>
            ) : status === "error" ? (
              <Text size="xsmall" color="status-critical">
                No se pudo copiar automáticamente.
              </Text>
            ) : null}
          </span>
          <Button
            size="small"
            icon={
              status === "copied" ? <Checkmark aria-hidden="true" /> : <Copy aria-hidden="true" />
            }
            label={label}
            onClick={handleCopy}
          />
        </Box>
      </Box>
      <pre className="code-block" data-testid="theme-snippet">
        {code}
      </pre>
    </Box>
  );
}
