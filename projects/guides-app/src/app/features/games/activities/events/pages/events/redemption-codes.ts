import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { AuthStore } from '../../../../../../core/auth/auth.store';
import { CheckboxDirective } from '../../../../../../shared/directives/checkbox/checkbox';
import type { RedemptionCode } from '@lib/types/redemption-code.type';

type Row = RedemptionCode & {redeemed: boolean};


export class RedemptionStore {
    private readonly auth = inject(AuthStore);
    readonly rows = signal<Row[]>([]);
    readonly message = signal('');

    constructor() {
        effect(onCleanup => {
            const user = this.auth.user();
            const controller = new AbortController();
            onCleanup(() => controller.abort());
            this.rows.set([]);
            this.message.set('');
            this.auth.request('/api/redemption-codes', {signal: controller.signal}).then(async response => {
                if (!response.ok) {throw new Error();}
                const rows = await response.json() as Row[];
                if (!controller.signal.aborted) {
                    this.rows.set(user ? rows : rows.map(row => ({...row, redeemed: localStorage.getItem('gg-code-' + row.id) === '1'})));
                }
            }).catch(() => {if (!controller.signal.aborted) {this.message.set('Unable to load redemption codes.');}});
        });
    }

}

@Component({
    selector: 'gg-redemption-codes',
    imports: [CheckboxDirective],
    templateUrl: './redemption-codes.html',
    styleUrl: './redemption-codes.scss'
})
export class RedemptionCodes {
    readonly expanded = signal(false);
    readonly expiry = Date.parse;
    readonly active = input.required<Row[]>();
    readonly redeemed = computed(() => this.active().length - this.remaining().length);
    private readonly auth = inject(AuthStore);
    private readonly store = inject(RedemptionStore);
    readonly showRedeemed = signal(false);
    readonly pending = signal(false);
    readonly message = signal('');
    readonly remaining = computed(() => this.active().filter(row => !row.redeemed));
    readonly visible = computed(() => this.showRedeemed() || !this.remaining().length ? this.active() : this.remaining());

    async copy(code: string) {
        try {await navigator.clipboard.writeText(code); this.message.set('Copied ' + code);}
        catch {this.message.set('Select and copy the code manually.');}
    }

    async mark(row: Row) {
        if (this.pending()) {return;}
        this.pending.set(true);
        const user = this.auth.user();
        const redeemed = !row.redeemed;
        try {
            if (user) {
                const result = await this.auth.request('/api/redemption-codes', {
                    method: 'PATCH', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({id: row.id, redeemed})
                });
                if (!result.ok) {throw new Error();}
            } else if (redeemed) {localStorage.setItem('gg-code-' + row.id, '1');}
            else {localStorage.removeItem('gg-code-' + row.id);}
            this.store.rows.update(rows => rows.map(item => item === row ? {...item, redeemed} : item));
            this.message.set('');
        } catch {this.message.set('Could not save redemption. Refresh the list and try again.');}
        finally {this.pending.set(false);}
    }
}
