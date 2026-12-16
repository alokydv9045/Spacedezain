import { permanentRedirect } from "next/navigation";

export default function LegacyFaqRedirectPage() {
  permanentRedirect("/faqs");
}
