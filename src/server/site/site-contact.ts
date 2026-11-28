import "server-only";

/**
 * E-mail público de contato (pedidos de remoção,
 * privacidade). Vem de variável de ambiente para não
 * ficar fixo no código.
 */
export function getContactEmail():
  string | null {
  return (
    process.env
      .CONTACT_EMAIL
      ?.trim() ||
    null
  );
}
