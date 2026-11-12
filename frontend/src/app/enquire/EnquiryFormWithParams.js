'use client';

import { useSearchParams } from 'next/navigation';
import EnquiryForm from '@/components/forms/EnquiryForm';

export default function EnquiryFormWithParams() {
  const params = useSearchParams();
  const service = params.get('service') || '';
  const eventType = params.get('eventType') || '';
  return <EnquiryForm preselectedService={service} preselectedEventType={eventType} />;
}
