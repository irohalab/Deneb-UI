import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { UIPopoverContent, UIPopoverRef } from '../../../../../irohalab/deneb-ui/src';

@Component({
    selector: 'popover-content',
    templateUrl: './popover-content.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styles: [`
        :host {
            display: block;
            position: absolute;
            width: 100px;
            height: 100px;
        }
    `]
})
export class PopoverContentComponent extends UIPopoverContent {
    constructor() {
        super(inject(UIPopoverRef<PopoverContentComponent>));
    }

    close() {
        this.popoverRef.close('closed!');
    }
}
