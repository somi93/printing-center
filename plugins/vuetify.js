// import this after install `@mdi/font` package
import '@mdi/font/css/materialdesignicons.css'

import 'vuetify/styles'
import {createVuetify} from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi-svg'

export default defineNuxtPlugin((app) => {
    const vuetify = createVuetify({
        icons: {
            defaultSet: 'mdi',
            aliases,
            sets: {
                mdi,
            },
        },
        theme: {
            defaultTheme: 'printing',
            themes: {
                printing: {
                    dark: false,
                    colors: {
                        surface: '#181624',
                        background: '#1f1d2b',
                        'surface-light': '#EEEEEE',
                        'surface-variant': '#424242',
                        'on-surface-variant': '#EEEEEE',
                        primary: '#de15ff',
                        secondary: '#48A9A6',
                        error: '#B00020',
                        info: '#2196F3',
                        success: '#4CAF50',
                        warning: '#FB8C00',
                    },
                }
            }
        }
    })
    app.vueApp.use(vuetify)
})