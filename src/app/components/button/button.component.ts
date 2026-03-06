import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
    selector: 'app-button',
    imports: [NgClass],
    templateUrl: './button.component.html',
})
export class ButtonComponent {
    @Input() text: string = '';
    @Input() link: string = '';
    @Input() target: '_blank' | '_self' | '_parent' | '_top' = '_self';
    @Input() color: 'teal' | 'orange' = 'teal';
    @Input() type: 'button' | 'submit' | 'reset' = 'button';
}
