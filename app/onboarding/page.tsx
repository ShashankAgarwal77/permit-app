import { OnboardingFlow, type Role } from "./OnboardingFlow";

const VALID_ROLES: Role[] = ["visitor", "officer", "gate"];

interface PageProps {
  searchParams: Promise<{ role?: string }>;
}

export default async function OnboardingPage({ searchParams }: PageProps) {
  const { role } = await searchParams;
  const initialRole: Role = VALID_ROLES.includes(role as Role)
    ? (role as Role)
    : "visitor";

  return <OnboardingFlow initialRole={initialRole} />;
}
