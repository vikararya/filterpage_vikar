import { useLoaderData, useSearchParams, Form, Link } from "react-router-dom";

/* ================= TYPES ================= */

type Province = { id: number; name: string };
type Regency = { id: number; name: string; province_id: number };
type District = { id: number; name: string; regency_id: number };

type LoaderData = {
  provinces: Province[];
  regencies: Regency[];
  districts: District[];
};

/* ================= LOADER ================= */

export async function loader(): Promise<LoaderData> {
  const res = await fetch("/data/indonesia_regions.json");
  return res.json();
}

/* ================= PAGE ================= */

export default function FilterPage() {
  const { provinces, regencies, districts } = useLoaderData() as LoaderData;
  const [searchParams] = useSearchParams();

  const province = searchParams.get("province") ?? "";
  const regency = searchParams.get("regency") ?? "";
  const district = searchParams.get("district") ?? "";

  const selectedProvince = Number(province);
  const selectedRegency = Number(regency);
  const selectedDistrict = Number(district);

  const filteredRegencies = regencies.filter((r) => r.province_id === selectedProvince);
  const filteredDistricts = districts.filter((d) => d.regency_id === selectedRegency);

  const provinceName = provinces.find((p) => p.id === selectedProvince)?.name;
  const regencyName = regencies.find((r) => r.id === selectedRegency)?.name;
  const districtName = districts.find((d) => d.id === selectedDistrict)?.name;

  const autoSubmit = (e: React.ChangeEvent<HTMLSelectElement>) =>
    e.currentTarget.form?.requestSubmit();

  const activeLevel = district
    ? "district"
    : regency
    ? "regency"
    : province
    ? "province"
    : null;

  const getClass = (level: string) =>
    activeLevel === level ? "text-blue-600 font-semibold" : "text-gray-500";

  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* ================= SIDEBAR ================= */}
      <aside className="w-72 bg-white p-6 shadow">
        {/* Header */}
        <div className="flex items-center gap-2 mb-10">
          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <path d="M2 12h20" />
            <path d="M12 2a15 15 0 010 20" />
            <path d="M12 2a15 15 0 000 20" />
          </svg>
          <h2 className="font-bold text-lg">Frontend Assessment</h2>
        </div>

        <h2 className="text-gray-400 mb-6 text-[10px] uppercase tracking-wide">
          Filter Wilayah
        </h2>

        {/* Form Filter */}
        <Form method="get" className="space-y-6">
          <SelectField
            label="PROVINSI"
            name="province"
            value={province}
            options={provinces}
            onChange={autoSubmit}
          />
          <SelectField
            label="KOTA/KABUPATEN"
            name="regency"
            value={regency}
            options={filteredRegencies}
            disabled={!province}
            onChange={autoSubmit}
          />
          <SelectField
            label="KECAMATAN"
            name="district"
            value={district}
            options={filteredDistricts}
            disabled={!regency}
            onChange={autoSubmit}
          />

          <Link
            to="/"
            className="block text-center text-sm border border-blue-600 text-blue-600 py-2 rounded-lg hover:bg-blue-50 transition"
          >
            Reset
          </Link>
        </Form>
      </aside>

      {/* ================= CONTENT ================= */}
      <div className="flex-1 bg-gray-50">
        {/* Breadcrumb */}
        <div className="border-b bg-white px-10 py-6 font-semibold text-xs">
          <span className="text-gray-400">Indonesia</span>

          {provinceName && (
            <>
              <span className="mx-2 text-gray-400">›</span>
              <span className={getClass("province")}>{provinceName}</span>
            </>
          )}

          {regencyName && (
            <>
              <span className="mx-2 text-gray-400">›</span>
              <span className={getClass("regency")}>{regencyName}</span>
            </>
          )}

          {districtName && (
            <>
              <span className="mx-2 text-gray-400">›</span>
              <span className={getClass("district")}>{districtName}</span>
            </>
          )}
        </div>

        {/* Main Section */}
        <div className="flex flex-col items-center justify-center text-center py-12 space-y-8">
          {provinceName && (
            <SectionTitle label="Provinsi" value={provinceName} showArrow={!!regencyName || !!districtName} />
          )}
          {regencyName && (
            <SectionTitle label="Kota / Kabupaten" value={regencyName} showArrow={!!districtName} />
          )}
          {districtName && (
            <SectionTitle label="Kecamatan" value={districtName} showArrow={false} />
          )}
        </div>
      </div>
    </div>
  );
}

/* ================= COMPONENTS ================= */

type SelectFieldProps = {
  label: string;
  name: string;
  value: string;
  options: { id: number; name: string }[];
  disabled?: boolean;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
};

function SelectField({ label, name, value, options, disabled, onChange }: SelectFieldProps) {
  const getIcon = () => {
    switch (label.toLowerCase()) {
      case "provinsi":
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M4 22h16V2H4v20zm2-2v-6h2v6H6zm4 0v-10h2v10h-2zm4 0v-4h2v4h-2zm4 0v-8h2v8h-2z" />
          </svg>
        );
      case "kota/kabupaten":
        return (
          <svg
            className="w-4 h-4 text-current"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 21V7a1 1 0 011-1h4V3h6v3h4a1 1 0 011 1v14H3z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 21v-6h2v6H7zm4 0v-4h2v4h-2zm4 0v-8h2v8h-2z" />
          </svg>
        );
      case "kecamatan":
        return (
          <svg
            className="w-4 h-4 text-current"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 11c1.656 0 3-1.344 3-3s-1.344-3-3-3-3 1.344-3 3 1.344 3 3 3z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 22s8-7 8-12a8 8 0 10-16 0c0 5 8 12 8 12z"
            />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative">
      <label className="block text-[10px] mb-2 text-gray-500 uppercase tracking-wider font-semibold">
        {label}
      </label>

      {/* wrapper untuk ikon + select */}
      <div className="relative">
        {/* Icon kiri */}
        <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">{getIcon()}</div>

        <select
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className="w-full border border-gray-500 rounded-xl pl-10 pr-10 py-2 text-xs text-black appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-200"
        >
          <option value="">Pilih {label.toLowerCase()}</option>
          {options.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.name}
            </option>
          ))}
        </select>

        {/* Custom Arrow kanan */}
        <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ label, value, showArrow = true }: { label: string; value: string; showArrow?: boolean }) {
  return (
    <div className="space-y-4">
      <div className="text-[10px] tracking-widest uppercase text-blue-500">{label}</div>
      <h1 className="text-5xl font-bold text-gray-800">{value}</h1>
      {showArrow && <div className="text-gray-300 text-2xl">↓</div>}
    </div>
  );
}