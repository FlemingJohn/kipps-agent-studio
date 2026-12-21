import { useState, type FormEvent } from "react";

export function useActionModal() {
  const [workEmail, setWorkEmail] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (workEmail.trim().length === 0) {
      return;
    }
    setSubmitted(true);
  }

  return {
    workEmail,
    organizationName,
    submitted,
    setWorkEmail,
    setOrganizationName,
    handleSubmit,
  };
}
