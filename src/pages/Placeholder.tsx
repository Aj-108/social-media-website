import { Link } from 'react-router-dom';
import PageMeta from '../components/ui/PageMeta';

interface Props {
  title: string;
  heading: string;
  message: string;
}

/** Used for pages that are linked in the design but were not part of the export. */
export default function Placeholder({ title, heading, message }: Props) {
  return (
    <>
      <PageMeta title={`${title} | Grow With US.`} description={message} />
      <section className="mx-auto flex min-h-[70vh] w-full max-w-3xl flex-col items-center justify-center gap-space-md px-margin py-space-xl text-center">
        <span className="font-label-sm text-label-sm uppercase text-secondary">{title}</span>
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface md:font-headline-lg md:text-headline-lg">
          {heading}
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">{message}</p>
        <div className="flex flex-wrap justify-center gap-space-sm">
          <Link
            to="/"
            className="rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary transition-all hover:bg-primary-container"
          >
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="rounded-full bg-surface-container-high px-space-lg py-space-sm font-label-lg text-label-lg text-on-surface transition-colors hover:bg-surface-bright"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
