import Link from "next/link";

export default function Home() {
  return (
    <div className="p-4 space-y-2">
      <Link href="/park">Park Car</Link><br />
      <Link href="/unpark">Unpark Car</Link><br />
      <Link href="/active">View Active</Link>
    </div>
  );
}