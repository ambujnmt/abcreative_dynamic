'use client';

/**
 * Loads Bootstrap's JavaScript once, in the browser only.
 * Importing the module also registers Bootstrap's data API (data-bs-toggle,
 * data-bs-slide, data-bs-dismiss …), exactly like the original <script> tag did.
 */

let promise = null;

export function loadBootstrap() {
  if (!promise) promise = import('bootstrap');
  return promise;
}
