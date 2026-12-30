import { Suspense } from "react";
import { AccessForm } from "./access-form";

export default function PitchAccessPage() {
  return (
    <Suspense fallback={null}>
      <AccessForm />
    </Suspense>
  );
}
