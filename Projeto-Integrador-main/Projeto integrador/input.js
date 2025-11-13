export class InputHandler {
    constructor() {
        this.keys = [];

        window.addEventListener('keydown', e => {
            // Lista de teclas que queremos rastrear
            const validKeys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter'];

            if (validKeys.includes(e.key) && !this.keys.includes(e.key)) {
                this.keys.push(e.key);
            }
        });

        window.addEventListener('keyup', e => {
            const validKeys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter'];

            if (validKeys.includes(e.key)) {
                this.keys = this.keys.filter(k => k !== e.key);
            }
        });
    }
}
