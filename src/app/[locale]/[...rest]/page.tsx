import { notFound } from "next/navigation";

/** Any path that isn't a page: show the 404 inside the site's layout, in the page's language. */
export default function UnknownPage() {
  notFound();
}
