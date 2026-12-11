import type { SupabaseClient } from "@supabase/supabase-js";
import {
  getCrmContactTags,
  normalizePhoneForCrm,
  triggerCrmNewOrderNotificationWorkflow,
  triggerCrmOrdersGroupWorkflow,
  upsertCrmContact,
} from "@/lib/crm";
import { buildStructuredQuoteMessage } from "@/lib/messaging";
import type { DeliveryMethod, OrderQuoteItem } from "@/lib/types";

/** Contacto de Órbita del grupo "Domicilio Órganic"; ORBITA_ORDERS_GROUP_CONTACT_ID lo reemplaza. */
const DEFAULT_ORDERS_GROUP_CONTACT_ID = "72jZuNAuZrzHccn5JWir";
export const JULY_20_LOCATION = {
  id: "44b21ed6-fe8e-4469-8cbe-50de4bdb7694",
  name: "20 de Julio",
  whatsapp: "+573508811340",
};
// Instancia de logística (+57 350 881 1341) en GoGHL de Organic Nails.
const LOGISTICS_WHATSAPP_OVERRIDE = "{ WA#3 }";

export interface AcceptedQuoteOrder {
  id: string;
  order_number: number;
  customer_name: string;
  customer_cedula: string;
  customer_phone: string;
  customer_email?: string | null;
  delivery_method: DeliveryMethod;
  address?: string | null;
  neighborhood?: string | null;
  address_details?: string | null;
  city?: string | null;
  department?: string | null;
  location_id?: string | null;
  location_name_snapshot?: string | null;
  location_whatsapp_snapshot?: string | null;
  ghl_contact_id?: string | null;
  quote_message?: string | null;
  sales_origin_type?: "store_location" | "catalogo_virtual" | null;
  sales_origin_location_id?: string | null;
  sales_origin_label?: string | null;
  quote_items?: OrderQuoteItem[] | null;
  quote_delivery_fee?: number | string | null;
}

function normalizeLocationName(value: string) {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function isJuly20LocationName(name: string | null | undefined) {
  const normalized = normalizeLocationName(name ?? "");
  return normalized === "20 de julio" || normalized === "sede 20 de julio";
}

export function getTaggedWhatsApp(tags: string[]) {
  const tag = tags.findLast((value) => /^wa\s*:/i.test(value.trim()));
  return normalizePhoneForCrm(tag?.trim().replace(/^wa\s*:/i, "") ?? "");
}

export function hasJuly20ContactTag(tags: string[]) {
  return tags.some((tag) => normalizeLocationName(tag) === "sede 20 de julio") ||
    getTaggedWhatsApp(tags) === JULY_20_LOCATION.whatsapp;
}

export async function belongsToJuly20(order: Pick<
  AcceptedQuoteOrder,
  "sales_origin_location_id" | "sales_origin_label" | "location_id" |
  "location_name_snapshot" | "location_whatsapp_snapshot" | "ghl_contact_id"
>) {
  if (
    order.sales_origin_location_id === JULY_20_LOCATION.id ||
    order.location_id === JULY_20_LOCATION.id ||
    isJuly20LocationName(order.sales_origin_label) ||
    isJuly20LocationName(order.location_name_snapshot) ||
    normalizePhoneForCrm(order.location_whatsapp_snapshot ?? "", "57") === JULY_20_LOCATION.whatsapp
  ) return true;

  // La sede guardada tiene prioridad sobre las etiquetas actuales del cliente.
  if (order.sales_origin_location_id || order.location_id ||
      order.location_name_snapshot || !order.ghl_contact_id) return false;

  return hasJuly20ContactTag(await getCrmContactTags(order.ghl_contact_id));
}

/**
 * Sedes que reciben sus pedidos directamente, también los envíos que
 * llegan por su línea. Por defecto, la sede 20 de Julio.
 */
export function isDirectNotificationLocation(name: string | null | undefined) {
  if (!name) return false;
  if (isJuly20LocationName(name)) return true;
  const configured = process.env.ORBITA_DIRECT_NOTIFICATION_LOCATIONS?.trim() ?? "";
  const normalizedName = normalizeLocationName(name);
  return configured
    .split(",")
    .map(normalizeLocationName)
    .some((candidate) => candidate && normalizedName.includes(candidate));
}

/**
 * De dónde viene el pedido, para el seguimiento: la sede asignada al contacto o,
 * si no tiene ninguna, el catálogo virtual.
 */
function describeOrderOrigin(order: AcceptedQuoteOrder) {
  const label = order.sales_origin_label?.trim();
  if (order.sales_origin_type !== "store_location" || !label) return "Solo catálogo virtual";
  return /^sede\b/i.test(label) ? label : `Sede ${label}`;
}

/**
 * "Cotización aprobada por el cliente" y el origen del pedido, seguidos del mismo
 * mensaje de la cotización que aceptó, con todos sus datos, sin la instrucción de
 * responder APROBAR o RECHAZAR. Si el pedido se aceptó sin cotización enviada, se
 * arma con el mismo formato a partir de lo solicitado.
 */
async function buildAcceptedQuoteMessage(
  order: AcceptedQuoteOrder,
  supabase: SupabaseClient,
  originLabel = describeOrderOrigin(order)
) {
  const origin = `*Origen:* ${originLabel}`;
  return `${ACCEPTED_QUOTE_HEADING}\n${origin}\n\n${await buildQuoteBody(order, supabase)}`;
}

const ACCEPTED_QUOTE_HEADING = "*✅ Cotización aprobada por el cliente*";

async function buildQuoteBody(order: AcceptedQuoteOrder, supabase: SupabaseClient) {
  const sentQuote = order.quote_message?.trim();
  if (sentQuote) {
    const sections = sentQuote.split("\n\n");
    const unavailableIndex = sections.findIndex((section) =>
      section.startsWith("*Productos no disponibles*\n")
    );
    const values = sections[unavailableIndex + 1];
    if (unavailableIndex >= 0 && /(?:^|\n)\*Total: [^\n]+\*$/.test(values ?? "")) {
      const unavailable = sections[unavailableIndex].replace(
        "*Productos no disponibles*",
        "*PRODUCTOS NO DISPONIBLES*"
      );
      sections.splice(unavailableIndex, 2, values, unavailable);
    }

    return sections
      .join("\n\n")
      .split("\n")
      .filter((line) => !/responde\s+APROBAR\s+o\s+RECHAZAR/i.test(line))
      .join("\n")
      .trim();
  }

  let items: OrderQuoteItem[] = Array.isArray(order.quote_items) ? order.quote_items : [];
  let deliveryFee = Number(order.quote_delivery_fee ?? 0);
  if (items.length === 0) {
    deliveryFee = 0;
    const { data } = await supabase
      .from("order_items")
      .select("product_id, variant_id, product_name_snapshot, variant_label_snapshot, quantity, unit_price, subtotal")
      .eq("order_id", order.id);
    items = (data ?? []).map((item) => ({
      product_id: item.product_id,
      variant_id: item.variant_id,
      product_name: item.product_name_snapshot,
      variant_label: item.variant_label_snapshot,
      quantity: Number(item.quantity),
      unit_price: Number(item.unit_price),
      subtotal: Number(item.subtotal),
      available: true,
    }));
  }
  const quoteNote = items.find((item) => item.quote_note)?.quote_note ?? null;

  return buildStructuredQuoteMessage(
    {
      order_number: order.order_number,
      customer_name: order.customer_name,
      customer_phone: order.customer_phone,
      customer_cedula: order.customer_cedula,
      customer_email: order.customer_email ?? null,
      delivery_method: order.delivery_method,
      address: order.address ?? null,
      neighborhood: order.neighborhood ?? null,
      address_details: order.address_details ?? null,
      city: order.city ?? null,
      department: order.department ?? null,
      location_name_snapshot: order.location_name_snapshot ?? null,
    },
    items,
    deliveryFee,
    quoteNote,
    { closingLines: [] }
  );
}

export async function notifyOrderRecipient(name: string, phone: string, message: string) {
  const destination = normalizePhoneForCrm(phone, "57");
  const contactId = await upsertCrmContact({
    name,
    phone: destination,
    source: "Alertas operativas - catálogo virtual",
  });
  // El contacto de 20 de Julio puede heredar una etiqueta wa: de otra sede.
  const notification = destination === JULY_20_LOCATION.whatsapp
    ? `${message}\n\n${LOGISTICS_WHATSAPP_OVERRIDE}`
    : message;
  await triggerCrmNewOrderNotificationWorkflow(contactId, notification);
}

/**
 * Avisa quién debe preparar un pedido con cotización aceptada:
 * - Recoger: la sede elegida.
 * - 20 de Julio: su WhatsApp directo, también si se identificó por etiquetas.
 * - Envío de otra sede configurada como directa: esa sede.
 * - Resto de envíos: el grupo de WhatsApp de domicilios.
 * Devuelve a quién se avisó.
 */
export async function notifyAcceptedQuote(
  order: AcceptedQuoteOrder,
  supabase: SupabaseClient
): Promise<string> {
  if (await belongsToJuly20(order)) {
    const { name, whatsapp } = JULY_20_LOCATION;
    const message = await buildAcceptedQuoteMessage(order, supabase, `Sede ${name}`);
    await notifyOrderRecipient(`Sede ${name}`, whatsapp, message);
    return `sede ${name}`;
  }

  const message = await buildAcceptedQuoteMessage(order, supabase);

  if (order.delivery_method === "recoger") {
    const phone = order.location_whatsapp_snapshot?.trim();
    const name = order.location_name_snapshot?.trim();
    if (!phone || !name) {
      throw new Error("El pedido para recoger no tiene una sede con WhatsApp para avisar.");
    }
    await notifyOrderRecipient(`Sede ${name}`, phone, message);
    return `sede ${name}`;
  }

  if (order.sales_origin_location_id) {
    const { data: origin, error } = await supabase
      .from("store_locations")
      .select("name, whatsapp_number")
      .eq("id", order.sales_origin_location_id)
      .maybeSingle();
    if (error) throw new Error("No se pudo verificar la sede de origen del pedido.");
    if (origin && isDirectNotificationLocation(origin.name)) {
      if (!origin.whatsapp_number?.trim()) {
        throw new Error(`La sede ${origin.name} no tiene un WhatsApp para avisar.`);
      }
      await notifyOrderRecipient(`Sede ${origin.name}`, origin.whatsapp_number, message);
      return `sede ${origin.name}`;
    }
  }

  const groupContactId =
    process.env.ORBITA_ORDERS_GROUP_CONTACT_ID?.trim() || DEFAULT_ORDERS_GROUP_CONTACT_ID;
  await triggerCrmOrdersGroupWorkflow(groupContactId, message);
  return "grupo de domicilios";
}
