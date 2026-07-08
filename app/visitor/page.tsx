import { Send } from "lucide-react";
import { EmptyState, Button } from "../components";
import styles from "../role-landing.module.css";

/**
 * PLACEHOLDER landing screen — proves the onboarding → role hand-off works.
 * The real Visitor home (request list, permit view) is its own craft pass
 * per ai/product/workflows/request-and-approval.md.
 */
export default function VisitorHome() {
  return (
    <main className={styles.page}>
      <p className={styles.roleTag}>Signed in — Visitor</p>
      <EmptyState
        icon={Send}
        title="No requests yet"
        description="When you request an entry permit, it will appear here."
        action={<Button>Request a permit</Button>}
      />
    </main>
  );
}
