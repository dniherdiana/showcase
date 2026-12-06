<script lang="ts">
  interface Props {
    whatsappHref: string;
    emailAddress: string;
  }

  let { whatsappHref, emailAddress }: Props = $props();

  let name = $state("");
  let email = $state("");
  let role = $state("Volunteer Application");
  let message = $state("");
  let submitted = $state(false);
  let errorMessage = $state("");

  const roles = [
    "Volunteer Application",
    "Grant & Institutional Support",
    "Corporate Partnership",
    "Media & Press Inquiry",
    "General Inquiry",
  ] as const;

  let nameInput: HTMLInputElement | undefined = $state();
  let emailInput: HTMLInputElement | undefined = $state();
  let messageInput: HTMLTextAreaElement | undefined = $state();

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      errorMessage = "Please enter your full name (at least 2 characters).";
      nameInput?.focus();
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      errorMessage = "Please provide a valid email address.";
      emailInput?.focus();
      return;
    }

    if (cleanMessage.length < 10) {
      errorMessage = "Please share at least 10 characters about your inquiry.";
      messageInput?.focus();
      return;
    }

    errorMessage = "";
    submitted = true;
  }

  function resetForm() {
    name = "";
    email = "";
    message = "";
    errorMessage = "";
    submitted = false;
  }

  let mailtoHref = $derived.by(() => {
    const subject = encodeURIComponent(`[${role}] Inquiry from ${name.trim() || "Supporter"}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nCategory: ${role}\n\n${message.trim()}`
    );
    return `mailto:${emailAddress}?subject=${subject}&body=${body}`;
  });
</script>

<div class="bg-surface-panel p-7 sm:p-10">
  {#if submitted}
    <div aria-live="polite" class="flex flex-col items-center gap-4 py-10 text-center">
      <h3 class="font-display text-2xl font-light text-ink-primary">
        Inquiry Ready for Dispatch
      </h3>
      <p class="max-w-md text-sm leading-relaxed text-ink-muted">
        Your message details have been prepared for our field operations desk. Use your email client or WhatsApp below to send directly, and our team typically replies within 24 hours on business days.
      </p>
      <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
        <a
          href={mailtoHref}
          class="btn-thunk inline-flex min-h-12 items-center justify-center rounded-button bg-cta-primary px-6 py-3 text-xs font-medium text-white hover:bg-cta-hover"
        >
          Open in Email Client
        </a>
        <button
          type="button"
          onclick={resetForm}
          class="btn-thunk min-h-12 rounded-button bg-surface-ground px-6 py-3 text-xs font-medium text-ink-primary hover:bg-surface-sage"
        >
          Prepare Another Message
        </button>
      </div>
    </div>
  {:else}
    <form onsubmit={handleSubmit} novalidate class="flex flex-col gap-5">
      <div>
        <h3 class="font-display text-2xl font-light text-ink-primary sm:text-3xl">
          Send a Direct Message
        </h3>
        <p class="mt-1 text-sm text-ink-muted">
          Connect with our foundation operations team or regional field station coordinators.
        </p>
      </div>

      {#if errorMessage}
        <p
          role="alert"
          aria-live="polite"
          class="border border-cta-primary/40 bg-surface-muted px-4 py-3 text-xs font-medium text-cta-hover"
        >
          {errorMessage}
        </p>
      {/if}

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div class="flex flex-col gap-2">
          <label for="contact-name" class="font-mono text-xs font-medium uppercase tracking-wider text-ink-primary">
            Your Full Name
          </label>
          <input
            id="contact-name"
            bind:this={nameInput}
            type="text"
            name="name"
            autocomplete="name"
            required
            bind:value={name}
            placeholder="Maya Lin"
            class="min-h-12 w-full border border-border-subtle bg-surface-ground px-4 py-3 text-sm text-ink-primary placeholder:text-ink-muted focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-accent"
          />
        </div>

        <div class="flex flex-col gap-2">
          <label for="contact-email" class="font-mono text-xs font-medium uppercase tracking-wider text-ink-primary">
            Email Address
          </label>
          <input
            id="contact-email"
            bind:this={emailInput}
            type="email"
            name="email"
            inputmode="email"
            autocomplete="email"
            spellcheck="false"
            required
            bind:value={email}
            placeholder="name@organization.org"
            class="min-h-12 w-full border border-border-subtle bg-surface-ground px-4 py-3 text-sm text-ink-primary placeholder:text-ink-muted focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-accent"
          />
        </div>
      </div>

      <div class="flex flex-col gap-2">
        <label for="contact-role" class="font-mono text-xs font-medium uppercase tracking-wider text-ink-primary">
          Inquiry Category
        </label>
        <select
          id="contact-role"
          name="role"
          bind:value={role}
          class="min-h-12 w-full border border-border-subtle bg-surface-ground px-4 py-3 text-sm text-ink-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-accent"
        >
          {#each roles as r (r)}
            <option value={r}>{r}</option>
          {/each}
        </select>
      </div>

      <div class="flex flex-col gap-2">
        <label for="contact-message" class="font-mono text-xs font-medium uppercase tracking-wider text-ink-primary">
          Your Message
        </label>
        <textarea
          id="contact-message"
          bind:this={messageInput}
          name="message"
          rows="5"
          required
          bind:value={message}
          placeholder="Tell us how you would like to collaborate or ask about our field programs..."
          class="w-full border border-border-subtle bg-surface-ground px-4 py-3 text-sm text-ink-primary placeholder:text-ink-muted focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-accent"
        ></textarea>
      </div>

      <div class="flex flex-col items-stretch justify-between gap-3 pt-1 sm:flex-row sm:items-center">
        <button
          type="submit"
          class="btn-thunk min-h-12 rounded-button bg-cta-primary px-7 py-3 text-sm font-medium text-white hover:bg-cta-hover focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
        >
          Prepare Inquiry Dispatch
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          class="btn-thunk inline-flex min-h-12 items-center justify-center rounded-button bg-surface-sage px-5 py-3 text-xs font-medium text-brand-accent hover:bg-surface-muted"
        >
          Message Field Coordinator
        </a>
      </div>
    </form>
  {/if}
</div>
