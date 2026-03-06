import { Component, Input, EventEmitter, Output } from '@angular/core';

@Component({
    selector: 'app-bar',
    imports: [],
    templateUrl: './bar.component.html',
})
export class BarComponent {
    @Input() question: string = '';
    @Input() answer: string = '';
    @Output() toggle = new EventEmitter<void>();
    openDrawer = false;

    onToggle() {
        this.openDrawer = !this.openDrawer;
        this.toggle.emit();
    }
}
