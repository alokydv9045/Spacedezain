import { permanentRedirect } from "next/navigation";

export default function LegacyHowWeWorkRedirectPage() {
  permanentRedirect("/our-process");
}
