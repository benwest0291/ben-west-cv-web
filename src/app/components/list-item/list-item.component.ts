import { Component, Input } from '@angular/core';
import { IconComponent } from '../icon/icon.component';

@Component({
    selector: 'app-list-item',
    standalone: true,
    imports: [IconComponent],
    templateUrl: './list-item.component.html',
})
export class ListItemComponent {
    @Input() iconName: string = '';
    @Input() text: string = '';
    @Input() href: string = '';
    @Input() target: string = '';
    @Input() textColor: string = 'text-white';
}
