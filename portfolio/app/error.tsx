"use client";

import { useEffect } from "react";

import { LocalizedText } from "@/components/LocalizedText";
import { messages } from "@/lib/messages";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    /* eslint-disable no-console */
    console.error(error);
  }, [error]);

  return (
    <div className="page-foreground">
      <h2>
        <LocalizedText text={messages.error} />
      </h2>
      <button
        onClick={
          // Attempt to recover by trying to re-render the segment
          () => reset()
        }
      >
        <LocalizedText text={messages.tryAgain} />
      </button>
    </div>
  );
}
