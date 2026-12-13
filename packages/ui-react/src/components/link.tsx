/* Hana UI React: Link */
import * as React from 'react';

/* 꼴: styles/link.css */
export function Link({ variant = 'underline', ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: 'underline' | 'quiet' }) {
  return <a className="h-link" data-variant={variant} {...rest} />;
}
