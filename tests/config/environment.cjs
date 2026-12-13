const { TestEnvironment } = require('jest-environment-jsdom')

const nativeGlobals = [
  'TextEncoder',
  'TextDecoder',
  'TextEncoderStream',
  'TextDecoderStream',
  'ReadableStream',
  'WritableStream',
  'TransformStream',
  'Request',
  'Response',
  'Headers',
  'FormData',
  'Blob',
  'File',
  'fetch',
  'BroadcastChannel',
  'AbortController',
  'AbortSignal',
  'structuredClone',
  'URL',
  'URLSearchParams',
]

class FitnessTestEnvironment extends TestEnvironment {
  constructor(config, context) {
    super(config, context)

    for (const name of nativeGlobals) {
      if (globalThis[name] !== undefined) {
        this.global[name] = globalThis[name]
      }
    }
  }
}

module.exports = FitnessTestEnvironment
