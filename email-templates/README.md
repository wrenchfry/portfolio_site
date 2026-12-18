# Contact email

EmailJS stores the active email template in its dashboard. Changing the website alone does not change a received email's layout.

Open the template referenced by `VITE_EMAILJS_TEMPLATE_ID`, choose the HTML code editor, and replace its content with `contact.html`. Set these fields and save:

| Field | Value |
| --- | --- |
| Subject | `Portfolio message from {{from_name}}` |
| From name | `Portfolio contact` |
| From email | The connected email service's default address |
| Reply-To | `{{reply_to}}` |
| To email | Your own receiving address |

Keep the double braces. EmailJS escapes submitted text so visitor HTML is displayed as text. The template preserves message line breaks and wraps long words. There is no application message-length limit.

EmailJS applies its own [50 KB limit to dynamic variables](https://www.emailjs.com/docs/user-guide/dynamic-variables-templates/).

The sender also supplies `name` and `email` for EmailJS's standard Contact Us template; `from_name` and `reply_to` preserve the existing template's variable names.

Verify with a message containing multiple paragraphs and `<example>` text, then check that Reply addresses the visitor. An actual delivery test needs your configured EmailJS account; local development reports the form as unavailable when its configuration is absent.
