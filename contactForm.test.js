const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

describe('Contact Form Textarea Unit Tests', () => {
    let document;

    beforeAll(() => {
        // Load the HTML file
        const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');
        const dom = new JSDOM(html);
        document = dom.window.document;
    });

    test('Textarea element should exist within the contact form', () => {
        const textarea = document.querySelector('.contact-form textarea');
        expect(textarea).not.toBeNull();
    });

    test('Textarea should have the "required" attribute', () => {
        const textarea = document.querySelector('.contact-form textarea');
        expect(textarea.hasAttribute('required')).toBe(true);
    });

    test('Textarea should have exactly 5 rows defined', () => {
        const textarea = document.querySelector('.contact-form textarea');
        expect(textarea.getAttribute('rows')).toBe('5');
    });

    test('Textarea should have a label associated with it', () => {
        // Finds the label immediately preceding the textarea in the form-group
        const textarea = document.querySelector('.contact-form textarea');
        const label = textarea.previousElementSibling;
        expect(label.tagName).toBe('LABEL');
        expect(label.textContent).toBe('Message');
    });
});