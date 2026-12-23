import { expect, test, type Page } from '@playwright/test';
import { collectProblems, DEV_URL } from './helpers.ts';

// Form, Field, TextField and TextArea in the browser.
// Page: examples/vite-spa/inputs.html.

async function open(page: Page, query = '?only=text,form'): Promise<void> {
  await page.goto(`${DEV_URL}inputs.html${query}`);
  await page.waitForFunction(() => window.__inputsReady === true);
  await page.waitForSelector('#page');
}
const events = (page: Page, kind?: string) => page.evaluate((k) => (window.__inputs ?? []).filter((e) => !k || e['kind'] === k), kind) as Promise<Record<string, unknown>[]>;
const clear = (page: Page) => page.evaluate(() => void (window.__inputs = []));
const formData = (page: Page, id: string) => page.evaluate((k) => window.__inputForms?.[k] ?? null, id);
const errorOf = (page: Page, id: string) => page.locator(`#${id}`).evaluate((el) => {
  const err = el.getAttribute('aria-errormessage');
  return err ? (document.getElementById(err)?.textContent ?? null) : null;
});

test.describe('TextField and TextArea', () => {
  test('typing fires onChange and onValueChange; controlled values never fight the caret', async ({ page }) => {
    const problems = collectProblems(page);
    await open(page);
    await page.locator('#tf-basic').fill('Ada');
    expect((await events(page, 'text')).at(-1)).toEqual({ kind: 'text', value: 'Ada', reason: 'input', source: 'keyboard' });
    const ctl = page.locator('#tf-controlled');
    await ctl.click();
    await page.keyboard.press('End');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.type('x');
    await expect(ctl).toHaveValue('Adxa');
    expect(await ctl.evaluate((el: HTMLInputElement) => el.selectionStart)).toBe(3);
    expect(problems).toEqual([]);
  });

  test('the clear button and Escape clear the value and fire onValueChange; the button is not a tab stop', async ({ page }) => {
    await open(page);
    const input = page.locator('#tf-clear');
    const button = page.getByRole('button', { name: 'Clear' }).first();
    await expect(button).toHaveAttribute('tabindex', '-1');
    await button.click();
    await expect(input).toHaveValue('');
    await expect(input).toBeFocused();
    expect((await events(page, 'clear')).at(-1)).toMatchObject({ value: '', reason: 'clear' });
    await input.fill('abc');
    await input.press('Escape');
    await expect(input).toHaveValue('');
  });

  test('the password reveal button toggles the input type and aria-pressed, keeping focus and caret in the input', async ({ page }) => {
    await open(page);
    const input = page.locator('#f-password');
    const button = page.getByRole('button', { name: 'Show password' }).first();
    await expect(button).toHaveAttribute('aria-controls', 'f-password');
    await expect(button).toHaveAttribute('aria-pressed', 'false');
    await input.click();
    await input.evaluate((el: HTMLInputElement) => el.setSelectionRange(2, 2));
    await button.click();
    await expect(input).toHaveAttribute('type', 'text');
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(input).toBeFocused();
    expect(await input.evaluate((el: HTMLInputElement) => el.selectionStart)).toBe(2);
    await button.click();
    await expect(input).toHaveAttribute('type', 'password');
    await expect(button).toHaveAttribute('aria-pressed', 'false');
  });

  test('ref and native focus / blur reach the input', async ({ page }) => {
    await open(page);
    await page.locator('#tf-basic').focus();
    await expect(page.locator('#tf-basic')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.locator('#tf-basic')).not.toBeFocused();
  });

  test('disabled inputs ignore typing, read-only ones stay focusable', async ({ page }) => {
    await open(page);
    await expect(page.locator('#tf-disabled')).toBeDisabled();
    await page.locator('#tf-readonly').focus();
    await page.keyboard.type('zz');
    await expect(page.locator('#tf-readonly')).toHaveValue('fixed');
  });

  test('autoResize grows the textarea with its content; resize maps to CSS', async ({ page }) => {
    await open(page);
    const ta = page.locator('#ta-auto');
    expect(await ta.evaluate((el) => getComputedStyle(el).resize)).toBe('vertical');
    const before = (await ta.boundingBox())!.height;
    await ta.fill('one\ntwo\nthree\nfour\nfive\nsix');
    const after = (await ta.boundingBox())!.height;
    expect(after).toBeGreaterThan(before + 20);
  });

  test('autoResize keeps rows as the minimum height', async ({ page }) => {
    await open(page);
    // Both rows={2}; #ta-count does not autoResize, so the attribute sizes it.
    const height = (id: string) => page.locator(id).evaluate((el) => el.getBoundingClientRect().height);
    expect(await height('#ta-auto')).toBe(await height('#ta-count'));
  });

  test('showCount shows n / maxLength, updates on typing and describes the textarea', async ({ page }) => {
    await open(page);
    const ta = page.locator('#ta-count');
    const countId = (await ta.getAttribute('aria-describedby'))!.split(' ').at(-1)!;
    const count = page.locator(`[id="${countId}"]`);
    await expect(count).toHaveText('0 / 20');
    await ta.fill('Hello');
    await expect(count).toHaveText('5 / 20');
    await ta.fill('x'.repeat(20));
    await expect(count).toHaveText('20 / 20');
    await expect(count).toHaveAttribute('data-limit', '');
  });
});

test.describe('Form validation', () => {
  test('errors appear after the first blur, then update on every change', async ({ page }) => {
    await open(page);
    const email = page.locator('#f-email');
    await email.fill('nope');
    expect(await errorOf(page, 'f-email')).toBeNull();
    await email.blur();
    await expect(email).toHaveAttribute('aria-invalid', 'true');
    expect(await errorOf(page, 'f-email')).toBe('Please enter a valid email address.');
    await email.fill('a@b.co');
    await expect(email).not.toHaveAttribute('aria-invalid', 'true');
    // validateOn="change" shows errors while typing.
    await page.locator('#f-change').fill('abcd');
    await expect(page.locator('#f-change')).toHaveAttribute('aria-invalid', 'true');
  });

  test('an invalid submit is blocked and focuses the first invalid field', async ({ page }) => {
    await open(page);
    await clear(page);
    await page.locator('#signup-submit').click();
    await expect(page.locator('#f-email')).toBeFocused();
    expect(await events(page, 'submit')).toEqual([]);
    const validate = (await events(page, 'validate')).at(-1)!;
    expect(validate['valid']).toBe(false);
    expect(validate['names']).toEqual(expect.arrayContaining(['email', 'code']));
    expect(await errorOf(page, 'f-email')).toBe('This field is required.');
  });

  test('native constraint attributes are reported through the field with the rule messages', async ({ page }) => {
    await open(page);
    const code = page.locator('#f-native');
    await code.fill('ab');
    await code.blur();
    expect(await errorOf(page, 'f-native')).toBe('Please enter at least 3 characters.');
    await code.fill('abc');
    expect(await errorOf(page, 'f-native')).toBe('Please enter a correct value.');
    await code.fill('ABC');
    await expect(code).not.toHaveAttribute('aria-invalid', 'true');
  });

  test('reportValidity() and :invalid agree with Salmon rules (setCustomValidity)', async ({ page }) => {
    await open(page);
    await page.locator('#f-email').fill('bad');
    const state = await page.evaluate(() => {
      const el = document.getElementById('f-email') as HTMLInputElement;
      return { valid: el.checkValidity(), message: el.validationMessage, matches: el.matches(':invalid') };
    });
    expect(state).toEqual({ valid: false, message: 'Please enter a valid email address.', matches: true });
    await page.evaluate(() => (document.getElementById('f-email') as HTMLInputElement).reportValidity());
    await expect(page.locator('#f-email')).toHaveAttribute('aria-invalid', 'true');
  });

  test('custom and async rules; a submit waits for pending rules, then submits', async ({ page }) => {
    await open(page);
    await page.locator('#f-email').fill('a@b.co');
    await page.locator('#f-native').fill('ABC');
    await page.locator('#f-plan').selectOption('pro');
    await page.locator('#f-confirm').fill('other');
    await page.locator('#f-confirm').blur();
    expect(await errorOf(page, 'f-confirm')).toBe('Passwords differ');
    await page.locator('#f-confirm').fill('secret');
    await page.locator('#f-async').fill('taken');
    await page.locator('#f-async').blur();
    await expect(page.locator('#f-async').locator('xpath=ancestor::div[contains(@class,"salmon-field")][1]')).toHaveAttribute('data-validating', '');
    await expect(page.locator('#f-async')).toHaveAttribute('aria-invalid', 'true');
    expect(await errorOf(page, 'f-async')).toBe('Handle taken');
    await page.locator('#f-async').fill('free');
    await clear(page);
    await page.locator('#signup-submit').click();
    await expect.poll(() => events(page, 'submit')).toEqual([{ kind: 'submit', form: 'signup' }]);
    expect(await formData(page, 'signup')).toEqual(expect.arrayContaining([['email', 'a@b.co'], ['handle', 'free'], ['plan', 'pro']]));
  });

  test('a form reset restores defaults and clears errors', async ({ page }) => {
    await open(page);
    await page.locator('#signup-submit').click();
    await expect(page.locator('#f-email')).toHaveAttribute('aria-invalid', 'true');
    await page.locator('#f-password').fill('changed');
    await page.locator('#signup-reset').click();
    await expect(page.locator('#f-password')).toHaveValue('secret');
    await expect(page.locator('#f-email')).not.toHaveAttribute('aria-invalid', 'true');
  });

  test('validationBehavior="aria" marks fields but lets the submit proceed', async ({ page }) => {
    await open(page);
    await clear(page);
    await page.locator('#aria-submit').click();
    await expect(page.locator('#a-email')).toHaveAttribute('aria-invalid', 'true');
    expect(await events(page, 'submit')).toEqual([{ kind: 'submit', form: 'aria' }]);
  });

  test('React 19 actions, useFormStatus pending state and server errors until the value changes', async ({ page }) => {
    await open(page);
    const user = page.locator('#action-form input[name="user"]');
    await user.fill('taken');
    await page.locator('#action-submit').click();
    await expect(page.locator('#action-submit')).toHaveAttribute('data-pending', '');
    await expect(user).toHaveAttribute('aria-invalid', 'true');
    expect(await page.locator('#action-form .salmon-field-error').textContent()).toBe('This user name is taken.');
    await user.fill('free');
    await expect(user).not.toHaveAttribute('aria-invalid', 'true');
  });

  test('changing a field\'s validation prop adds and removes rules', async ({ page }) => {
    await open(page);
    const field = page.locator('#rules-field');
    await field.fill('ab');
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await page.locator('#rules-toggle').click();
    await expect(field).not.toHaveAttribute('aria-invalid', 'true');
    await page.locator('#rules-toggle').click();
    await expect(field).toHaveAttribute('aria-invalid', 'true');
  });

  test('server markup hydrates with zero warnings and stays interactive', async ({ page }) => {
    const problems = collectProblems(page);
    await open(page, '?hydrate&only=text,form');
    await page.locator('#tf-basic').fill('x');
    await expect(page.locator('#tf-basic')).toHaveValue('x');
    expect(problems).toEqual([]);
  });

  test('inputs follow the inherited direction', async ({ page }) => {
    await open(page, '?dir=rtl&only=text');
    expect(await page.locator('#tf-adorn').evaluate((el) => getComputedStyle(el).direction)).toBe('rtl');
    const start = await page.locator('#text .salmon-input-group-adornment[data-position="start"]').first().boundingBox();
    const input = await page.locator('#tf-adorn').boundingBox();
    expect(start!.x).toBeGreaterThan(input!.x);
  });
});

test.describe('Form fields beyond TextField', () => {
  const openFields = (page: Page) => open(page, '?only=form-fields');
  const errorIn = (page: Page, selector: string) => page.locator(selector).locator('xpath=ancestor::div[contains(concat(" ", @class, " "), " salmon-picker ")][1]').locator('.salmon-picker__error');

  test('DatePicker validation runs with the other fields and the first error takes focus', async ({ page }) => {
    await openFields(page);
    await clear(page);
    await page.locator('#ff-submit').click();
    await expect(page.locator('#ff-name')).toBeFocused();
    expect((await events(page, 'ff-validate')).at(-1)).toEqual({ kind: 'ff-validate', valid: false, names: ['name', 'day'] });
    await expect(errorIn(page, '#ff-date')).toHaveText('This field is required.');
    await expect(page.locator('#ff-date')).toHaveAttribute('aria-invalid', 'true');
    await page.locator('#ff-name').fill('Ada');
    await page.locator('#ff-submit').click();
    await expect(page.locator('#ff-date [role="spinbutton"]').first()).toBeFocused();
    await page.keyboard.type('01022025');
    await expect(errorIn(page, '#ff-date')).toHaveCount(0);
  });

  test('a Select without validation shows server errors for its name until the value changes', async ({ page }) => {
    await openFields(page);
    const select = page.locator('#ff-server-select');
    const error = page.locator('#ff-server-form .salmon-dropdown-field-error');
    await expect(error).toHaveText('Pick another parent.');
    await expect(select).toHaveAttribute('aria-invalid', 'true');
    await select.click();
    await page.getByRole('listbox', { name: 'Parent' }).getByRole('option', { name: 'kiwi' }).click();
    await expect(error).toHaveCount(0);
    await expect(select).not.toHaveAttribute('aria-invalid', 'true');
  });

  test('a FormList row that moves takes its value, touched state, server error and focus along; a field with preserve false drops its value', async ({ page }) => {
    await openFields(page);
    const form = page.locator('#ff-rows-form');
    const out = page.locator('#ff-rows-out');
    const row = (index: number) => form.locator('.salmon-field').nth(index);
    await expect(row(0).locator('.salmon-field-error')).toHaveText('Taken');
    await page.getByLabel('Person 1').fill('Bea');
    const button = await page.getByRole('button', { name: 'Move 0' }).elementHandle();
    await button!.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByLabel('Person 1')).toHaveValue('Ada');
    await expect(row(1).locator('.salmon-field-error')).toHaveText('Taken');
    await expect(row(0).locator('.salmon-field-error')).toHaveCount(0);
    expect(await button!.evaluate((el) => el === document.activeElement)).toBe(true);
    await expect(out).toHaveText(JSON.stringify([true, false, { people: [{ first: 'Bea' }, { first: 'Ada' }], kept: 'a', dropped: 'b' }]));
    await page.locator('#ff-rows-hide').click();
    await expect(out).toHaveText(JSON.stringify([true, false, { people: [{ first: 'Bea' }, { first: 'Ada' }], kept: 'a' }]));
  });

  test('a FormList row added where a server error points has no error; the error stays with its row, also after a remount', async ({ page }) => {
    await openFields(page);
    const row = (index: number) => page.locator('#ff-added-form .salmon-field').nth(index);
    const check = async (): Promise<void> => {
      await expect(page.getByLabel('Guest 0')).toHaveValue('New');
      await expect(row(0).locator('.salmon-field-error')).toHaveCount(0);
      await expect(row(1).locator('.salmon-field-error')).toHaveText('Taken');
    };
    await expect(row(0).locator('.salmon-field-error')).toHaveText('Taken');
    await page.locator('#ff-added-add').click();
    await check();
    await page.locator('#ff-added-toggle').click();
    await expect(row(0)).toHaveCount(0);
    await page.locator('#ff-added-toggle').click();
    await check();
  });

  test('a form reset leaves a controlled field to its parent', async ({ page }) => {
    await openFields(page);
    await clear(page);
    await page.locator('#ff-draft').fill('keep');
    await page.locator('#ff-reset').click();
    await expect(page.locator('#ff-draft')).toHaveValue('keep');
    await expect(page.locator('#ff-draft-out')).toHaveText('keep');
    expect((await events(page, 'draft')).filter((e) => e['reason'] === 'reset')).toEqual([]);
  });

  test('a form reset leaves controlled fields of every kind to their parent', async ({ page }) => {
    await openFields(page);
    await page.locator('#ff-reset-submit').click();
    const before = await formData(page, 'ff-reset');
    expect(before?.length).toBeGreaterThan(10);
    await clear(page);
    await page.locator('#ff-reset-reset').click();
    await page.evaluate(() => new Promise((r) => setTimeout(r, 50)));
    expect(await events(page, 'ctl')).toEqual([]);
    await page.locator('#ff-reset-submit').click();
    expect(await formData(page, 'ff-reset')).toEqual(before);
  });

  test('a blur error does not swallow the click that moved focus', async ({ page }) => {
    await openFields(page);
    await page.locator('#ff-blur').click();
    await page.locator('#ff-press').click();
    await expect(page.locator('#ff-press')).toHaveAttribute('data-count', '1');
    expect(await errorOf(page, 'ff-blur')).toBe('This field is required.');
  });

  test('validation.required marks the label under requiredMark', async ({ page }) => {
    await openFields(page);
    const mark = (selector: string) => page.locator(selector).evaluate((el) => getComputedStyle(el, '::before').content);
    expect(await mark('label[for="ff-name"]')).toContain('*');
    await expect(page.locator('#ff-name')).toHaveAttribute('aria-required', 'true');
  });

  test('validation.required and required mark Rating, Slider, SignaturePad and the pickers', async ({ page }) => {
    await openFields(page);
    const labels = await page.locator('#ff-mark-form').evaluate((form) =>
      [...form.querySelectorAll('.salmon-field-label, .salmon-picker__label')].map((el) => [el.textContent, getComputedStyle(el, '::before').content]),
    );
    expect(labels.map(([text]) => text)).toEqual(['Stars', 'Level', 'Sign', 'Date', 'Range', 'Time']);
    for (const [text, mark] of labels) expect(mark, String(text)).toContain('*');
  });

  test('a Field around an element without setCustomValidity reports custom errors', async ({ page }) => {
    const problems = collectProblems(page);
    await openFields(page);
    await page.locator('#ff-custom-submit').click();
    expect(await errorOf(page, 'ff-custom')).toBe('Custom error');
    await expect(page.locator('#ff-custom')).toBeFocused();
    expect(problems).toEqual([]);
  });
});

test.describe('Standard Schema and trim', () => {
  test('a field schema shows its first issue and clears it once the value passes', async ({ page }) => {
    await open(page, '?only=schema');
    const input = page.locator('#s-code');
    await input.fill('ab');
    await expect.poll(() => errorOf(page, 's-code')).toBe('Three capital letters');
    await input.fill('ABC');
    await expect.poll(() => errorOf(page, 's-code')).toBe(null);
  });

  test('a Form schema issue lands on the field its path names and blocks the submit', async ({ page }) => {
    await open(page, '?only=schema');
    await page.locator('#s-password').fill('secret');
    await page.locator('#s-confirm').fill('other');
    await page.locator('#schema-submit').click();
    await expect.poll(() => errorOf(page, 's-confirm')).toBe('Passwords do not match');
    await expect.poll(() => errorOf(page, 's-password')).toBe(null);
    await expect(page.locator('#s-confirm')).toBeFocused();
    expect(await formData(page, 'schema-form')).toBe(null);
  });

  test('a Form schema run from one field updates the cross-field error another field shows', async ({ page }) => {
    await open(page, '?only=schema');
    const password = page.locator('#s-password');
    const confirm = page.locator('#s-confirm');
    await password.fill('a');
    await confirm.fill('a');
    await confirm.blur();
    await expect.poll(() => errorOf(page, 's-confirm')).toBe(null);
    await password.fill('b');
    await expect.poll(() => errorOf(page, 's-confirm')).toBe('Passwords do not match');
    await password.fill('a');
    await expect.poll(() => errorOf(page, 's-confirm')).toBe(null);
    // The password's own rule fails; the form schema still updates the confirmation.
    await password.fill('');
    await expect.poll(() => errorOf(page, 's-password')).toBe('This field is required.');
    await expect.poll(() => errorOf(page, 's-confirm')).toBe('Passwords do not match');
  });

  test('trim stores the trimmed value on blur and submits it', async ({ page }) => {
    await open(page, '?only=schema');
    await page.locator('#s-password').fill('same');
    await page.locator('#s-confirm').fill('same');
    const input = page.locator('#s-trim');
    await input.fill('  Ada  ');
    await input.blur();
    await expect(input).toHaveValue('Ada');
    await page.locator('#schema-submit').click();
    expect(await formData(page, 'schema-form')).toEqual([['password', 'same'], ['confirm', 'same'], ['nick', 'Ada']]);
  });
});
