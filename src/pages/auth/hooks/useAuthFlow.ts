import { useState, type FormEvent } from "react";

function formatDisplayName(emailAddress: string): string {
  const localPart = emailAddress.split("@")[0] ?? "";
  const cleaned = localPart.trim();
  if (cleaned.length === 0) {
    return "Fleming John";
  }
  const parts = cleaned.split(".");
  return parts
    .filter((part) => part.length > 0)
    .map((part) => `${part.slice(0, 1).toUpperCase()}${part.slice(1)}`)
    .join(" ");
}

export function useAuthFlow(onCompleteAuth: (userName: string) => void) {
  const [isSignInMode, setIsSignInMode] = useState(false);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [emailInput, setEmailInput] = useState("");

  function toggleSignInMode(): void {
    setIsSignInMode((current) => !current);
  }

  function openEmailForm(): void {
    setShowEmailForm(true);
  }

  function handleEmailSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const trimmed = emailInput.trim();
    if (trimmed.length === 0) {
      return;
    }
    onCompleteAuth(formatDisplayName(trimmed));
  }

  function handleProviderContinue(): void {
    onCompleteAuth("Fleming John");
  }

  return {
    isSignInMode,
    showEmailForm,
    emailInput,
    setEmailInput,
    toggleSignInMode,
    openEmailForm,
    handleEmailSubmit,
    handleProviderContinue,
  };
}
