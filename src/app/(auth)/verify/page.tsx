import { Suspense } from 'react';
import VerifyForm from './_components/VerifyForm';

export default function VerifyPage() {
  return (
    <Suspense fallback={<div>Verifying...</div>}>
      <VerifyForm />
    </Suspense>
  );
}