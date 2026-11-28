import "server-only";

const DEFAULT_CONTACT_EMAIL =
  "reussitetecnologia@gmail.com";

/**
 * E-mail público de contato (pedidos de remoção,
 * privacidade). `CONTACT_EMAIL` permite trocar sem
 * deploy de código.
 */
export function getContactEmail():
  string {
  return (
    process.env
      .CONTACT_EMAIL
      ?.trim() ||
    DEFAULT_CONTACT_EMAIL
  );
}
