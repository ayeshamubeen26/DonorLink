import Link from "next/link";

export default function Home() {
  return (
    <section className="py-16 text-center">
      <h1 className="text-4xl font-bold">Find A Blood Donor In Minutes</h1>
      <p className="mx-auto mt-4 max-w-xl text-gray-600">
        Search willing donors by blood group and city, or register to help when
        someone needs you.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link
          href="/search"
          className="rounded bg-red-600 px-5 py-3 text-white"
        >
          Find A Donor
        </Link>
        <Link href="/register" className="rounded border px-5 py-3">
          Become A Donor
        </Link>
      </div>
    </section>
  );
}