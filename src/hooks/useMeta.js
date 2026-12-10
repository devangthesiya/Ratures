import { useEffect } from 'react';
import { metadata } from '../data/metadata';

export default function useMeta(pathname) {
  useEffect(() => {
    const fragment = document.createDocumentFragment();
    for (const [tag, attributes, text] of metadata(pathname)) {
      const element = document.createElement(tag);
      element.setAttribute('data-page-meta', '');
      for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
      if (text) element.textContent = text;
      fragment.appendChild(element);
    }
    document.head.querySelectorAll('[data-page-meta]').forEach(element => element.remove());
    document.head.appendChild(fragment);
  }, [pathname]);
}
