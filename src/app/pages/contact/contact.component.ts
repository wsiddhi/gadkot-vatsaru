import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  template: `
    <div class="contact-section">
      <h2>Contact Us</h2>
      <form>
        <div>
          <label for="name">Name</label>
          <input type="text" id="name" placeholder="Your Name" />
        </div>
        <div>
          <label for="email">Email</label>
          <input type="email" id="email" placeholder="Your Email" />
        </div>
        <div>
          <label for="message">Message</label>
          <textarea id="message" placeholder="Your Message"></textarea>
        </div>
        <button type="submit">Send</button>
      </form>
    </div>
  `,
  styleUrls: ['./contact.component.less'],
})
export class ContactComponent {}
