import type {
  ReactNode,
} from "react";

import {
  Box,
} from "@/components/Box";

import {
  Text,
} from "@/components/Text";

export type LegalSection = {
  title:
    string;

  body:
    ReactNode;
};

type LegalDocumentProps = {
  title:
    string;

  updatedAtLabel:
    string;

  intro:
    string;

  sections:
    LegalSection[];
};

export function LegalDocument({
  title,
  updatedAtLabel,
  intro,
  sections,
}: LegalDocumentProps) {
  return (
    <Box
      as="main"
      preset="page"
      className="flex-1"
    >
      <Box
        preset="container"
        paddingY="xl"
      >
        <article
          className="
            mx-auto max-w-3xl
          "
        >
          <Text
            preset="eyebrow"
            tone="subtle"
          >
            Atualizado em {updatedAtLabel}
          </Text>

          <Text
            preset="pageTitle"
            className="mt-3"
          >
            {title}
          </Text>

          <Text
            preset="bodyLarge"
            tone="muted"
            className="mt-4"
          >
            {intro}
          </Text>

          {sections.map(
            (section) => (
              <section
                key={
                  section.title
                }
                className="
                  mt-10 border-t
                  border-border pt-6
                "
              >
                <Text
                  preset="sectionTitle"
                  as="h2"
                >
                  {
                    section.title
                  }
                </Text>

                <div
                  className="
                    mt-3 space-y-3
                    font-sans text-base
                    leading-7
                    text-foreground
                    [&_a]:text-primary
                    [&_a]:underline
                    [&_li]:ml-5
                    [&_ul]:list-disc
                    [&_ul]:space-y-1
                  "
                >
                  {
                    section.body
                  }
                </div>
              </section>
            ),
          )}
        </article>
      </Box>
    </Box>
  );
}
