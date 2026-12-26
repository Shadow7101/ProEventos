import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const PASSWORD_RULE =
  'Use de 8 a 128 caracteres, com maiúscula, minúscula, número e caractere especial.';

/** A mesma política da API (PasswordPolicyAttribute). */
export const passwordPolicy: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const value = String(control.value ?? '');
  if (!value) return null;

  const valid =
    value.length >= 8 &&
    value.length <= 128 &&
    /\p{Lu}/u.test(value) &&
    /\p{Ll}/u.test(value) &&
    /\p{Nd}/u.test(value) &&
    /[^\p{L}\p{Nd}]/u.test(value);
  return valid ? null : { passwordPolicy: true };
};

/** Aplicado ao grupo: a confirmação precisa repetir a nova senha. */
export const passwordsMatch: ValidatorFn = (group: AbstractControl): ValidationErrors | null =>
  group.get('newPassword')?.value === group.get('confirmation')?.value
    ? null
    : { passwordsMismatch: true };
