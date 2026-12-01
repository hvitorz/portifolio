// Contact form: inserts into the public "contatos" table in Supabase.
// RLS only allows INSERT for anon, so the insert must not chain .select().
const URL_ = import.meta.env.VITE_SUPABASE_URL;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const W3F_KEY = import.meta.env.VITE_WEB3FORMS_KEY;
const LINKEDIN = 'https://www.linkedin.com/in/hvitorz';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function initContact() {
  const form = document.getElementById('form-contato');
  const fallback = document.getElementById('contato-fallback');
  if (!form) return;

  if (!URL_ || !KEY) {
    form.hidden = true;
    fallback.hidden = false;
    return;
  }

  const status = document.getElementById('f-status');
  const button = document.getElementById('f-enviar');
  const fields = {
    nome: form.elements.nome,
    email: form.elements.email,
    mensagem: form.elements.mensagem,
  };

  const say = (html, kind = '') => {
    status.className = 'form__status' + (kind ? ` is-${kind}` : '');
    status.innerHTML = html;
  };

  const validate = () => {
    const problems = [];
    const nome = fields.nome.value.trim();
    const email = fields.email.value.trim();
    const mensagem = fields.mensagem.value.trim();
    fields.nome.setAttribute('aria-invalid', String(nome.length < 2));
    fields.email.setAttribute('aria-invalid', String(!EMAIL_RE.test(email)));
    fields.mensagem.setAttribute('aria-invalid', String(mensagem.length < 5));
    if (nome.length < 2) problems.push('seu nome');
    if (!EMAIL_RE.test(email)) problems.push('um e-mail válido');
    if (mensagem.length < 5) problems.push('uma mensagem');
    return { ok: problems.length === 0, problems, data: { nome, email, mensagem } };
  };

  Object.values(fields).forEach((f) => f.addEventListener('input', () => {
    if (f.getAttribute('aria-invalid') === 'true') f.setAttribute('aria-invalid', 'false');
  }));

  let client;
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (form.elements.site.value) { say('Mensagem enviada. Obrigado!', 'ok'); form.reset(); return; } // honeypot

    const { ok, problems, data } = validate();
    if (!ok) {
      say(`Falta preencher ${problems.join(', ').replace(/, ([^,]*)$/, ' e $1')}.`, 'err');
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    button.disabled = true;
    button.textContent = 'Enviando…';
    say('Enviando mensagem…');
    try {
      if (!client) {
        const { createClient } = await import('@supabase/supabase-js');
        client = createClient(URL_, KEY, { auth: { persistSession: false, autoRefreshToken: false } });
      }
      const { error } = await client.from('contatos').insert(data);
      if (error) throw error;
      if (W3F_KEY) {
        // E-mail notification; the message is already saved in Supabase, so a failure here is only logged.
        fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: W3F_KEY,
            subject: `Portfólio: nova mensagem de ${data.nome}`,
            from_name: 'Portfólio hvitorz.pages.dev',
            replyto: data.email,
            name: data.nome,
            email: data.email,
            message: data.mensagem,
          }),
        }).then((r) => r.json()).then((j) => { if (!j.success) console.error('[web3forms]', j); })
          .catch((e) => console.error('[web3forms]', e));
      }
      form.reset();
      say('Mensagem enviada. Obrigado, eu respondo em breve!', 'ok');
    } catch (err) {
      console.error('[contato]', err);
      say(`Não consegui enviar agora. Tente de novo ou fale comigo no <a href="${LINKEDIN}" target="_blank" rel="noopener noreferrer">LinkedIn</a>.`, 'err');
    } finally {
      button.disabled = false;
      button.textContent = 'Enviar mensagem';
    }
  });
}
