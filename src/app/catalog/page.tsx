import { permanentRedirect } from "next/navigation";

export default function LegacyCatalogRedirectPage() {
  permanentRedirect("/products");
}
