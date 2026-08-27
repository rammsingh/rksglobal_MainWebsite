export interface InquiryPayload {
  name: string;
  company?: string;
  email: string;
  mobile?: string;
  country?: string;
  service?: string;
  budget?: string;
  message: string;
}

interface InquiryCreated {
  success: true;
  inquiryId: number;
}

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/$/, "");

export async function saveInquiry(
  payload: InquiryPayload,
): Promise<InquiryCreated> {
  const response = await fetch(`${apiBaseUrl}/api/inquiries`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = (await response.json().catch(() => null)) as
    | InquiryCreated
    | { error?: string }
    | null;

  if (!response.ok) {
    throw new Error(
      data && "error" in data && data.error
        ? data.error
        : "We could not save your inquiry right now.",
    );
  }

  if (!data || !("success" in data) || data.success !== true) {
    throw new Error("The server returned an unexpected response.");
  }

  return data;
}