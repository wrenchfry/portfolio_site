import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { runInNewContext } from 'node:vm'
import ts from 'typescript'

const source = readFileSync(new URL('../src/lib/email.ts', import.meta.url), 'utf8')
const compiled = ts.transpileModule(source.replaceAll('import.meta.env', '__emailEnv'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
}).outputText
const configuration = {
  VITE_EMAILJS_PUBLIC_KEY: ' public-test-key ',
  VITE_EMAILJS_SERVICE_ID: ' test-service ',
  VITE_EMAILJS_TEMPLATE_ID: ' test-template ',
}

function loadEmail(send, environment = configuration) {
  const exports = {}
  runInNewContext(compiled, {
    exports, __emailEnv: environment, Error,
    require(name) {
      assert.equal(name, '@emailjs/browser')
      return { __esModule: true, default: { send } }
    },
  })
  return exports
}

test('sends both template naming formats and preserves paragraphs and long messages', async () => {
  const requests = []
  const email = loadEmail(async (...args) => requests.push(args))
  const message = '  Hello <example>\n\nSecond paragraph.\n' + 'Long message. '.repeat(2000) + '\n  '
  await email.sendPortfolioMessage({ fromName: ' Visitor ', replyTo: ' visitor@example.com ', message })
  assert.equal(requests.length, 1)
  const [service, template, payload, options] = requests[0]
  assert.equal(service, 'test-service')
  assert.equal(template, 'test-template')
  assert.deepEqual(JSON.parse(JSON.stringify(payload)), {
    name: 'Visitor', email: 'visitor@example.com', from_name: 'Visitor', reply_to: 'visitor@example.com', message,
  })
  assert.equal(options.publicKey, 'public-test-key')
})

test('missing configuration stops before contacting EmailJS', async () => {
  const email = loadEmail(() => assert.fail('No request should be sent'), {})
  assert.equal(email.emailJsConfigured, false)
  await assert.rejects(email.sendPortfolioMessage({ fromName: 'Visitor', replyTo: 'visitor@example.com', message: 'Hi' }),
    { message: 'The contact form is not configured yet.' })
})

test('blank fields are rejected before sending', async () => {
  const email = loadEmail(() => assert.fail('No request should be sent'))
  for (const field of ['fromName', 'replyTo', 'message']) {
    await assert.rejects(email.sendPortfolioMessage({ fromName: 'Visitor', replyTo: 'visitor@example.com', message: 'Hi', [field]: ' \n ' }),
      { message: 'Please fill in all the fields before sending your message.' })
  }
})

test('a provider rejection produces a useful error without exposing its response', async () => {
  const email = loadEmail(async () => { throw { status: 429, text: 'Provider details' } })
  await assert.rejects(email.sendPortfolioMessage({ fromName: 'Visitor', replyTo: 'visitor@example.com', message: 'Hi' }),
    { message: 'The message could not be sent right now. Please try again or email me directly.' })
})
