import { Inbox } from "lucide-react";
import { EmptyState } from "../components";
import styles from "../role-landing.module.css";

/**
 * PLACEHOLDER landing screen — proves the onboarding → role hand-off works.
 * The real Officer queue is its own craft pass per
 * ai/product/workflows/request-and-approval.md.
 */
export default function OfficerHome() {
  return (
    <main className={styles.page}>
      <p className={styles.roleTag}>Signed in — Approving Officer</p>
      <EmptyState
        icon={Inbox}
        title="No pending requests"
        description="When a visitor submits a request, it will appear here for review."
      />
    </main>
  );
}
