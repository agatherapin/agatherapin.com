import { notFound } from 'next/navigation';

// Any unknown address inside the site shows the not-found page, within the site layout.
export default function CatchAll() {
    notFound();
}
