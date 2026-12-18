import { prisma } from "@/lib/prisma";
import { BLOOD_GROUPS, eligibleCutoff, labelFor } from "@/lib/blood";

type Props = {
  searchParams: Promise<{ group?: string; city?: string }>;
};

export default async function SearchPage({ searchParams }: Props) {
  const { group, city } = await searchParams;

  const validGroup = BLOOD_GROUPS.find((g) => g.value === group)?.value;
  const cleanCity = city?.trim().toLowerCase();
  const searched = Boolean(validGroup || cleanCity);

  const donors = searched
    ? await prisma.donor.findMany({
        where: {
          available: true,
          ...(validGroup && { bloodGroup: validGroup }),
          ...(cleanCity && { city: { contains: cleanCity } }),
          OR: [
            { lastDonation: null },
            { lastDonation: { lt: eligibleCutoff() } },
          ],
        },
        orderBy: { createdAt: "desc" },
        take: 50,
      })
    : [];

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Find A Donor</h1>

      <form className="mb-6 flex flex-wrap gap-3">
        <select
          name="group"
          defaultValue={validGroup ?? ""}
          className="rounded border bg-white p-2"
        >
          <option value="">Any blood group</option>
          {BLOOD_GROUPS.map((g) => (
            <option key={g.value} value={g.value}>
              {g.label}
            </option>
          ))}
        </select>
        <input
          name="city"
          defaultValue={city ?? ""}
          placeholder="City"
          className="rounded border bg-white p-2"
        />
        <button className="rounded bg-red-600 px-4 py-2 text-white">
          Search
        </button>
      </form>

      {!searched && (
        <p className="text-gray-600">
          Choose a blood group or enter a city to see available donors.
        </p>
      )}

      {searched && donors.length === 0 && (
        <p className="text-gray-600">
          No available donors found. Try a nearby city or any blood group.
        </p>
      )}

      <ul className="space-y-3">
        {donors.map((d) => {
          const digits = d.phone.replace(/\D/g, "");
          return (
            <li
              key={d.id}
              className="flex items-center justify-between rounded border bg-white p-4"
            >
              <div>
                <p className="font-semibold">{d.name}</p>
                <p className="text-sm text-gray-600">
                  {labelFor(d.bloodGroup)} in{" "}
                  <span className="capitalize">{d.city}</span>
                </p>
              </div>
              <div className="flex gap-2 text-sm">
                <a
                  href={"tel:+" + digits}
                  className="rounded bg-red-600 px-3 py-2 text-white"
                >
                  Call
                </a>
                <a
                  href={"https://wa.me/" + digits}
                  className="rounded border px-3 py-2"
                >
                  WhatsApp
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}