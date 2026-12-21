import type { FormEvent } from "react";

export interface AuthPageProps {
  onCompleteAuth: (userName: string) => void;
  onBackToLanding: () => void;
}

export interface AuthCardProps {
  isSignInMode: boolean;
  showEmailForm: boolean;
  emailInput: string;
  onToggleSignInMode: () => void;
  onOpenEmailForm: () => void;
  onEmailChange: (value: string) => void;
  onEmailSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onProviderContinue: () => void;
  onBackToLanding: () => void;
}
