
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [
        sveltekit({
            adapter: adapter({
                fallback: '200.html'
            }),

            compilerOptions: {
                runes: ({ filename }) =>
                    filename.split(/[/\\]/).includes('node_modules')
                        ? undefined
                        : true
            },

            csp: {
                mode: 'hash',

                directives: {
                    'default-src': ['self'],
                    'base-uri': ['self'],
                    'object-src': ['none'],
                    'script-src': ['self'],

                    'style-src': [
                        'self',
                        'https://fonts.googleapis.com'
                    ],

                    'style-src-attr': ['unsafe-inline'],

                    'font-src': [
                        'self',
                        'https://fonts.gstatic.com',
                        'data:'
                    ],

                    'img-src': [
                        'self',
                        'data:',
                        'blob:'
                    ],

                    'connect-src': [
                        'self',
                        'https://*.googleapis.com',
                        'https://*.firebaseapp.com',
                        'https://*.firebaseio.com'
                    ],

                    'frame-src': [
                        'self',
                        'https://*.firebaseapp.com',
                        'https://accounts.google.com'
                    ],

                    'form-action': ['self']
                }
            }
        })
    ]
});
