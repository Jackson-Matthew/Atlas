import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router";
import { api } from "@/lib/api";

type ActivityActionsProps = {
  activityId: string;
  backTo: string;
  onDeleted: (activityId: string) => void;
};

const button =
  "flex h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors disabled:opacity-50";

export default function ActivityActions({
  activityId,
  backTo,
  onDeleted,
}: ActivityActionsProps) {
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    setDeleting(true);
    setError("");
    try {
      await api(`/api/activities/${activityId}`, { method: "DELETE" });
      onDeleted(activityId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setDeleting(false);
    }
  }

  if (confirming) {
    return (
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <p role="alert" className="mr-2 text-sm">
          {error || "Delete this activity? You can't undo this."}
        </p>
        <button
          type="button"
          autoFocus
          onClick={() => setConfirming(false)}
          disabled={deleting}
          className={`${button} bg-foreground/5 hover:bg-foreground/10`}
        >
          Keep it
        </button>
        <button
          type="button"
          onClick={handleDelete}
          disabled={deleting}
          className={`${button} bg-destructive text-white hover:bg-destructive/85`}
        >
          {deleting ? "Deleting..." : "Delete"}
        </button>
      </div>
    );
  }

  return (
    <div className="mt-5 flex gap-2">
      <Link
        to={`/activities/${activityId}/edit`}
        state={{ backTo }}
        className={`${button} bg-foreground/5 hover:bg-foreground/10`}
      >
        <Pencil className="size-4" />
        Edit
      </Link>
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className={`${button} text-destructive hover:bg-destructive/10`}
      >
        <Trash2 className="size-4" />
        Delete
      </button>
    </div>
  );
}
