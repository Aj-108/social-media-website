import { useRef, useState, type FormEvent } from 'react';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
/** Web3Forms access key (public by design, it only lets people send to your inbox). Preferred. */
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;
/** Optional fallback: any other service that accepts a JSON POST (Formspree, your own API…). */
const OTHER_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
const ENDPOINT = WEB3FORMS_KEY ? WEB3FORMS_URL : OTHER_ENDPOINT;

export function useContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [services, setServices] = useState<string[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [sent, setSent] = useState<{ name: string; business: string; services: string[] } | null>(null);
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState('');

  const toggleService = (service: string) => {
    setServices((prev) => (prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]));
    // adding or removing a pill clears the services error once at least one is selected
    if (!(services.length === 1 && services[0] === service)) {
      setErrors((prev) => prev.filter((e) => e !== 'services'));
    }
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const invalid = Array.from(form.querySelectorAll<HTMLInputElement>('[required]'))
      .filter((field) => {
        const value = field.value.trim();
        return !value || (field.type === 'email' && !EMAIL.test(value));
      })
      .map((field) => field.id);
    if (!services.length) invalid.push('services');
    setErrors(invalid);
    setFailure('');
    if (invalid.length) return;

    const values = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (ENDPOINT) {
      setSending(true);
      try {
        const fields: Record<string, string> = { ...values, services: services.join(', ') };
        const body = WEB3FORMS_KEY
          ? {
              ...fields,
              access_key: WEB3FORMS_KEY,
              subject: `New inquiry from ${fields.fullName.trim()} (${fields.businessName.trim()})`,
              from_name: 'Grow With US. website',
              name: fields.fullName,
              botcheck: '', // spam trap: Web3Forms drops submissions where this is filled
            }
          : fields;
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(body),
        });
        const result = WEB3FORMS_KEY ? await res.json() : { success: true };
        if (!res.ok || !result.success) throw new Error(String(res.status));
      } catch {
        setFailure('Sorry, your inquiry could not be sent. Please try again.');
        return;
      } finally {
        setSending(false);
      }
    }
    setSent({ name: values.fullName.trim(), business: values.businessName.trim(), services });
  };

  const reset = () => {
    formRef.current?.reset();
    setServices([]);
    setErrors([]);
    setSent(null);
  };

  return { formRef, services, errors, sent, sending, failure, toggleService, submit, reset };
}
