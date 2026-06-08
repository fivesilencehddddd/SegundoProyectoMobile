import { Directive, Input } from '@angular/core';
import { NG_VALIDATORS, Validator, AbstractControl, ValidationErrors } from '@angular/forms';

@Directive({
    selector: '[customMinLength]',
    standalone: true,
    providers: [{ provide: NG_VALIDATORS, useExisting: MinLengthDirective, multi: true }]
})
export class MinLengthDirective implements Validator {
    @Input('customMinLength') minLength: string = '';

    validate(control: AbstractControl): ValidationErrors | null {
        if (!control.value) return null;
        const limit = parseInt(this.minLength, 10) || 0;
        const isValid = control.value.trim().length >= limit;
        return isValid ? null : { 'customMinLength': true };
    }
}