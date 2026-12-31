import { queryPartners } from "@/lib/partnersQuery";
import { type Partner } from "@/data/partnersData";
import PartnersView from "./PartnersView";

export const revalidate = 14400;

export default async function PartnersPage() {
  const result = await queryPartners().catch(() => [] as Partner[]);
  return <PartnersView initialPartners={Array.isArray(result) ? result : result.data} />;
}
