import { redirect } from "next/navigation";

/**
 * La factura se escribe en una ventana sobre la lista de facturas. Esta dirección se conserva porque
 * la usan los borradores, los enlaces a "nueva factura", las direcciones de antes y la vuelta tras
 * iniciar sesión: lleva a esa ventana, con el borrador si lo nombra.
 */
export default async function NuevaFacturaPage({ searchParams }: { searchParams: Promise<{ borrador?: string | string[] }> }) {
  const { borrador } = await searchParams;
  const draftId = Array.isArray(borrador) ? borrador[0] : borrador;
  redirect(draftId ? `/documents/invoices?borrador=${encodeURIComponent(draftId)}` : "/documents/invoices?factura=nueva");
}
