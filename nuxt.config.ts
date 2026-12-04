// https://nuxt.com/docs/api/configuration/nuxt-config
import vuetify, {transformAssetUrls} from 'vite-plugin-vuetify'

export default defineNuxtConfig({
    app: {
        head: {
            htmlAttrs: {
                lang: 'sr',
            },
            meta: [
                {charset: 'utf-8'}, // Set your desired charset
            ],
            link: [
                {rel: 'shortcut icon', type: "image/x-icon", href: 'https://www.printing-center.eu/favicon.ico'}, // Replace with your favicon file type and name
            ],
        }
    },
    router: {
        base: `/inspire`,
        extendRoutes(routes) {
            let addAlias = (route) => {
                if (route.children && route.children.length) {
                    route.children.forEach(addAlias)
                }
                route.alias = (route.path + '/index.html').replace('//', '/')
            };
            routes.forEach(addAlias)
        }
    },
    // devtools: { enabled: true },
    devServer: {
        port: 3003
    },
    build: {
        transpile: ['vuetify'],
    },
    modules: [
        'nuxt-aos',
        '@nuxtjs/device',
        '@nuxtjs/i18n',
        'nuxt-gtag',
        (_options, nuxt) => {
            nuxt.hooks.hook('vite:extendConfig', (config) => {
                // @ts-expect-error
                config.plugins.push(vuetify({autoImport: true}))
            })
        },
        //...
    ],
    gtag: {
        id: 'G-N1TT0BTLHB',
        enabled: false,
        debug: false, // Enable to test in development mode
    },
    i18n: {
        vueI18n: './i18n.config.ts' // if you are using custom path, default
    },
    vite: {
        vue: {
            template: {
                transformAssetUrls,
            },
        },
    },
    generate: {
        dir: 'posta',
    }
})
