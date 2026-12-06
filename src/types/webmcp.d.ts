import 'react';

/**
 * WebMCP declarative HTML attributes (https://github.com/webmachinelearning/webmcp/blob/main/declarative-api-explainer.md).
 * React 19 renders lowercase custom attributes directly onto DOM elements during SSR and hydration.
 */
declare module 'react' {
  interface FormHTMLAttributes<T> {
    toolname?: string;
    tooldescription?: string;
    toolautosubmit?: boolean | '';
  }

  interface InputHTMLAttributes<T> {
    toolparamtitle?: string;
    toolparamdescription?: string;
  }

  interface SelectHTMLAttributes<T> {
    toolparamtitle?: string;
    toolparamdescription?: string;
  }

  interface TextareaHTMLAttributes<T> {
    toolparamtitle?: string;
    toolparamdescription?: string;
  }
}
