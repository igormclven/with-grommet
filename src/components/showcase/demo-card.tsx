"use client";

import type { ReactNode } from "react";
import { Box, Heading, Paragraph } from "grommet";

export function DemoCard({
  title,
  description,
  children,
  id,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <Box
      id={id}
      background="background-front"
      border={{ color: "border", side: "all", size: "xsmall" }}
      round="large"
      pad="medium"
      gap="medium"
      elevation="small"
      data-testid={id ? `demo-${id}` : undefined}
    >
      <Box gap="xsmall">
        <Heading level={3} margin="none" size="small">
          {title}
        </Heading>
        {description ? (
          <Paragraph margin="none" size="small">
            {description}
          </Paragraph>
        ) : null}
      </Box>
      {children}
    </Box>
  );
}
