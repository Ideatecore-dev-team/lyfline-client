import { queryDoctors, type PaginatedDoctorsResponse } from "@/lib/doctorsQuery";
import DoctorsView from "./DoctorsView";

export const revalidate = 14400;

const EMPTY: PaginatedDoctorsResponse = { data: [], meta: { total: 0, page: 1, limit: 12, totalPages: 1 } };

export default async function DoctorsPage() {
  const result = await queryDoctors({ page: 1, limit: 12 }).catch(() => EMPTY);
  return <DoctorsView initialData={Array.isArray(result) ? { ...EMPTY, data: result } : result} />;
}
