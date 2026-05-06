"use client";

import { useState } from "react";
import { removeLetter } from "@/app/actions";
import { useRouter } from "next/navigation";

export default function DeleteLetterButton({ ownerToken }: { ownerToken: string }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to permanently delete this letter? This action cannot be undone.")) {
      return;
    }

    setIsDeleting(true);
    try {
      const success = await removeLetter(ownerToken);
      if (success) {
        alert("Letter has been reduced to ashes.");
        router.push("/");
      } else {
        alert("Failed to delete the letter.");
        setIsDeleting(false);
      }
    } catch (error) {
      console.error(error);
      alert("An error occurred while deleting.");
      setIsDeleting(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className="px-6 py-2 bg-red-800 text-red-50 hover:bg-red-900 transition-colors rounded-sm font-playfair disabled:opacity-50 mt-8 shadow-sm"
    >
      {isDeleting ? "Burning..." : "Permanently Delete Letter"}
    </button>
  );
}
