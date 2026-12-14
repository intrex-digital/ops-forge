import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from './App';

describe('App', () => {
  it('renders the app landmark', () => {
    const markup = renderToStaticMarkup(<App />);

    expect(markup).toContain('<main');
    expect(markup).toContain('aria-label="OpsForge"');
  });
});
