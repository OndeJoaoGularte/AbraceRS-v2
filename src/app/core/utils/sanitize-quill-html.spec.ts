import { registerQuillHtmlSanitizerWindow, sanitizeQuillHtml } from './sanitize-quill-html';

describe('sanitizeQuillHtml', () => {
  it('keeps basic formatting and strips scripts', () => {
    const clean = sanitizeQuillHtml(
      '<p>Olá <strong>mundo</strong></p><script>alert(1)</script>',
      window,
    );

    expect(clean).toContain('<strong>mundo</strong>');
    expect(clean).not.toContain('script');
  });

  it('keeps inline styles used by the editor', () => {
    const clean = sanitizeQuillHtml('<p style="color: rgb(230, 0, 0);">Texto</p>', window);

    expect(clean).toContain('style="color: rgb(230, 0, 0);"');
  });

  it('keeps trusted YouTube iframes and removes unknown embeds', () => {
    const trusted = sanitizeQuillHtml(
      '<iframe class="ql-video" src="https://www.youtube.com/embed/abc123"></iframe>',
      window,
    );
    const blocked = sanitizeQuillHtml(
      '<iframe src="https://evil.example/embed"></iframe>',
      window,
    );

    expect(trusted).toContain('https://www.youtube.com/embed/abc123');
    expect(blocked).not.toContain('iframe');
  });

  it('uses the registered server window when the current window cannot sanitize', () => {
    registerQuillHtmlSanitizerWindow(window);

    const clean = sanitizeQuillHtml('<p>Texto do servidor</p><script>alert(1)</script>', null);

    expect(clean).toContain('Texto do servidor');
    expect(clean).not.toContain('script');
  });
});
