import { ScanLine } from "lucide-react";
import { EmptyState } from "../components";
import styles from "../role-landing.module.css";

/**
 * PLACEHOLDER landing screen — proves the onboarding → role hand-off works.
 * The real Gate Security scan screen is its own craft pass per
 * ai/product/workflows/gate-verification.md.
 */
export default function GateHome() {
  return (
    <main className={styles.page}>
      <p className={styles.roleTag}>Signed in — Gate Security</p>
      <EmptyState
        icon={ScanLine}
        title="Ready to verify"
        description="Scan a visitor's permit or enter their code to check them in."
      />
    </main>
  );
}
