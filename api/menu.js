export default [
    {
        title: 'Proizvodi',
        to: {name: 'products'},
        children: [
            {
                title: 'Digitalna štampa',
                img: '/inspire/media/images/products/banners/aman/AMAN-BILBORD-1.jpg',
                to: {name: 'digitalna-stampa'},
                children: [
                    {
                        img: '/inspire/media/images/products/autografika/aman/AMAN-2.jpg',
                        title: 'Autografika',
                        to: {name: 'digitalna-stampa-autografika'}
                    },
                    {
                        img: '/inspire/media/images/products/banners/novi-dorcol/NOVI-DORCOL-ceradno-platno-1.jpg',
                        title: 'Baner i mesh',
                        to: {name: 'digitalna-stampa-baner'}
                    },
                    {
                        img: '/inspire/media/images/products/glass-graphics/soccer/soccer-pvc-folija-1.jpg',
                        title: 'Prozorska i zidna grafika',
                        to: {name: 'digitalna-stampa-prozorska-grafika'}
                    },
                    // {
                    //     title: 'Podna grafika',
                    //     to: {}
                    // },
                    {
                        img: '/inspire/media/images/products/plate-materials/fest-2021/PENA KARTON (1).jpg',
                        title: 'Pločasti materijali',
                        to: {name: 'digitalna-stampa-plocasti-materijali'}
                    },
                    // {
                    //     title: 'Kliritne barijere',
                    //     to: {}
                    // },
                ]
            },
            {
                title: 'Offset štampa',
                img: '/inspire/media/images/products/memorandums/printing-center/PRINTING CENTER.jpg',
                to: {name: 'offset-stampa'},
                children: [
                    {
                        title: 'Katalozi i Flajeri',
                        img: '/inspire/media/images/products/catalogs/chips/CACANSKI CHIPS katalog 1.jpg',
                        to: {name: 'offset-stampa-katalozi-i-flajeri'}
                    },
                    {
                        title: 'Lifleti i Plakati',
                        img: '/inspire/media/images/products/plackets/svet-mama/flajer2.jpg',
                        to: {name: 'offset-stampa-lifleti-i-plakati'}
                    },
                    {
                        title: 'Memorandumi i Vizit karte',
                        img: '/inspire/media/images/products/memorandums/printing-center/PRINTING CENTER.jpg',
                        to: {name: 'offset-stampa-memorandumi-i-vizit-karte'}
                    },
                    {
                        title: 'Cenovnici, karte pića, podmetači i jelovnici',
                        img: '/inspire/media/images/products/pricelist/s-menu/FABRIKA S MENU I PODMETAC.jpg',
                        to: {name: 'offset-stampa-cenovnici-karte-pica-podmetaci'}
                    },
                ]
            },
            {
                title: 'Reklamni display',
                to: {name: 'reklamni-display'},
                img: '/inspire/media/images/products/ad-display/carnex/PALETNO OSTRVO (1).jpg'
            },
            {
                title: 'Kartonske police',
                img: '/inspire/media/images/products/police/nectar/NECTAR-FAMILY-POLICE-1.jpg',
                to: {name: 'kartonske-police-i-paletni-omotaci'}
            },
            {
                title: 'LED 3D slova i svetleće reklame',
                img: '/inspire/media/images/products/led/aman/AMAN-PLUS-SVETLECA-REKLAMA.jpg',
                to: {name: 'led-3d-slova-i-svetlece-reklame'}
            },
            {
                title: 'Totemi',
                img: '/inspire/media/images/products/totems/aman/ZASTAVA-1.jpg',
                to: {name: 'totemi-zastave-jarboli-satori'}
            },
            {
                title: 'Digitalni OOH ekrani',
                img: '/inspire/media/images/products/ooh/a-blok/A-BLOK-svetleci-display-1.jpg',
                to: {name: 'digitalni-ooh-ekrani'}
            },
            {
                title: 'Promo pult i štand',
                img: '/inspire/media/images/products/stand/exit/EXIT-stand-1.jpg',
                to: {name: 'promo-pult-i-stand'}
            },
            {
                title: 'POP-POS Materijali',
                img: '/inspire/media/images/products/pop-pos/clipsy/VOBLER-4.jpg',
                to: {name: 'pop-pos-materijali'}
            },
            {
                title: 'Roll up i pop up',
                img: '/inspire/media/images/products/roll/svet-mama/rollup2.jpg',
                to: {name: 'roll-up-i-pop-up'}
            },
        ]
    },
    {
        title: 'Usluge',
        to: {name: 'index', query: {services: 1}, hash: '#services'}
        // children: [
        //     {
        //         title: 'Dizajn i priprema za štampu',
        //         to: {}
        //     },
        //     {
        //         title: 'Lasersko i CNC sečenje',
        //         to: {}
        //     },
        //     {
        //         title: 'Konsalting',
        //         to: {}
        //     },
        //     {
        //         title: 'Montaža i lepljenje folije',
        //         to: {}
        //     },
        //     {
        //         title: 'Projektna i tehnička dokumentacija',
        //         to: {}
        //     },
        //     {
        //         title: 'Projektno planiranje',
        //         to: {}
        //     },
        // ]
    },
    {
        title: 'Dizajn i priprema za štampu',
        to: {name: 'dizajn-i-priprema-za-stampu'},
    },
    // {
    //     title: 'Animacija i džinglovi',
    //     to: {}
    // },
    {
        title: 'Kompanija',
        to: {name: 'kompanija'}
    },
    // {
    //     title: 'B2B',
    //     to: {}
    // },
    {
        title: 'Kontakt',
        to: {name: 'kontakt'}
    },
]