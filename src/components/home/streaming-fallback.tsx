"use client";

import { Box, Skeleton, Text } from "grommet";

export function StreamingFallback() {
  return (
    <Box
      background="background-front"
      border={{ color: "border", side: "all", size: "xsmall" }}
      round="large"
      pad="medium"
      gap="small"
      as="output"
      aria-live="polite"
      aria-busy="true"
      data-testid="streaming-fallback"
    >
      <Text size="small" weight="bold">
        Renderizando comprobación de SSR en streaming…
      </Text>
      <Skeleton height="28px" width="min(100%, 340px)" />
      <Skeleton height="18px" width="100%" />
      <Skeleton height="42px" width="min(100%, 260px)" />
    </Box>
  );
}
