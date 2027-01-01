import StackTracey = require('../stacktracey')

const trace = new StackTracey ()
const local: boolean = trace.isThirdParty ('app.js')
const remote: boolean | string = trace.isThirdParty ('app.js', 'cdn.example.org')
const noDomain: boolean = trace.isThirdParty ('app.js', undefined)
const domainResult: ReturnType<StackTracey['isThirdParty']> = 'cdn.example.org'

declare const entry: StackTracey.Entry
const domain: string | undefined = entry.externalDomain

class CustomStackTracey extends StackTracey {
    isThirdParty (path: string, externalDomain?: string): boolean {
        return Boolean (super.isThirdParty (path, externalDomain))
    }
}
