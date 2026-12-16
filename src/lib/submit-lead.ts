import type { QuoteFormValues } from "@/lib/schemas";

export interface SubmitLeadResponse {
  success: boolean;
  message?: string;
}

/**
 * Submits consultation / factory-visit / floor-plan lead payloads cleanly.
 * Uses multipart/form-data when a floor plan binary is attached, or JSON otherwise.
 */
export async function submitLeadRequest(
  values: QuoteFormValues,
  floorPlanFile: File | null,
  wishlistItems?: string[]
): Promise<SubmitLeadResponse> {
  const attachedWishlist =
    wishlistItems && wishlistItems.length > 0 ? wishlistItems : undefined;

  let res: Response;
  if (floorPlanFile) {
    const formData = new FormData();
    formData.append("name", values.name);
    formData.append("phone", values.phone);
    formData.append("city", values.city);
    formData.append("propertyType", values.propertyType);
    formData.append("visitType", values.visitType);
    formData.append("budget", values.budget);
    if (values.plotSize) formData.append("plotSize", values.plotSize);
    if (values.preferredDate) formData.append("preferredDate", values.preferredDate);
    if (values.preferredSlot) formData.append("preferredSlot", values.preferredSlot);
    if (values.utmSource) formData.append("utmSource", values.utmSource);
    if (values.message) formData.append("message", values.message);
    if (attachedWishlist) {
      formData.append("wishlistItems", JSON.stringify(attachedWishlist));
    }
    formData.append("file", floorPlanFile);
    formData.append("floorPlanName", floorPlanFile.name);

    res = await fetch("/api/leads", {
      method: "POST",
      body: formData,
    });
  } else {
    res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...values,
        floorPlanName: values.floorPlanName || undefined,
        wishlistItems: attachedWishlist,
      }),
    });
  }

  const json = (await res.json()) as SubmitLeadResponse;
  if (!res.ok || !json.success) {
    throw new Error(json.message || "Could not submit your request");
  }
  return json;
}
