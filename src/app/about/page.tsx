import { permanentRedirect } from "next/navigation";

export default function LegacyAboutRedirectPage() {
  permanentRedirect("/about-us");
}
