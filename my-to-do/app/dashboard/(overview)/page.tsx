import Link from "next/link";
import ListSearch from "../components/ListSearch";

export default function Page() {
  return (
    <section>
      <h1>Dashboard Page</h1>
      <ListSearch placeholder="Have a look for a list" />
      <Link href={"/"}>Home</Link>
    </section>
  );
}
