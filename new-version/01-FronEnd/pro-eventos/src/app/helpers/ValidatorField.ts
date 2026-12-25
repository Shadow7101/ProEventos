import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class ValidatorField {
  /** Validador de grupo: marca `mustMatch` quando os dois campos são diferentes. */
  static mustMatch(controlName: string, matchingControlName: string): ValidatorFn {
    return (group: AbstractControl): ValidationErrors | null => {
      const value = group.get(controlName)?.value;
      const matchingValue = group.get(matchingControlName)?.value;

      return value !== matchingValue ? { mustMatch: true } : null;
    };
  }
}
