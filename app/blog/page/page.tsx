import { permanentRedirect } from 'next/navigation';

// /blog/page on its own names no page; the first page of the index is /blog.
export default function BlogPageRoot() {
  permanentRedirect('/blog');
}
