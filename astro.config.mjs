// @ts-check
import {defineConfig} from 'astro/config';
import starlight from '@astrojs/starlight';

const GITHUB = 'https://github.com/Fidorial/Fidorial';
const JAVADOC = 'https://javadocs.fidorial.moe';

// https://astro.build/config
export default defineConfig({
    site: 'https://docs.fidorial.moe',
    integrations: [
        starlight({
            title: 'Fidorial',
            description:
                'Documentation for Fidorial, a Minecraft server written from scratch in Java, and its plugin API.',
            // English is the default language (served at /), French lives under /fr/.
            // A page is linked to its translation by sharing the same file path:
            // src/content/docs/guides/events.mdx <-> src/content/docs/fr/guides/events.mdx
            // A page missing in French falls back to the English one, with a notice.
            defaultLocale: 'root',
            locales: {
                root: {label: 'English', lang: 'en'},
                fr: {label: 'Français', lang: 'fr'},
            },
            social: [
                {icon: 'github', label: 'GitHub', href: GITHUB},
                {icon: 'discord', label: 'Discord', href: 'https://discord.gg/uUJQEB7XNN'},
            ],
            editLink: {
                baseUrl: 'https://github.com/Fidorial/docs/edit/master/',
            },
            lastUpdated: true,
            expressiveCode: {
                themes: ['catppuccin-mocha', 'catppuccin-latte'],
                styleOverrides: {
                    borderRadius: '0.8rem',
                    borderColor: 'var(--sl-color-gray-5)',
                    codeFontFamily: 'var(--__sl-font-mono)',
                    uiFontFamily: 'var(--__sl-font)',
                    codeBackground: ({theme}) => (theme.type === 'dark' ? '#1d0f27' : '#fff7fb'),
                    frames: {
                        editorActiveTabIndicatorTopColor: '#e0428e',
                        editorTabBarBackground: ({theme}) =>
                            theme.type === 'dark' ? '#170b1f' : '#f6ecf6',
                        editorActiveTabBackground: ({theme}) =>
                            theme.type === 'dark' ? '#1d0f27' : '#fff7fb',
                        terminalTitlebarBackground: ({theme}) =>
                            theme.type === 'dark' ? '#170b1f' : '#f6ecf6',
                        terminalBackground: ({theme}) => (theme.type === 'dark' ? '#1d0f27' : '#fff7fb'),
                        frameBoxShadowCssValue: 'none',
                    },
                },
            },
            customCss: [
                '@fontsource-variable/atkinson-hyperlegible-next',
                '@fontsource-variable/bricolage-grotesque',
                '@fontsource-variable/jetbrains-mono',
                './src/styles/fidorial.css',
            ],
            sidebar: [
                {
                    label: 'Getting started',
                    translations: {fr: 'Démarrer'},
                    items: [
                        {
                            label: 'Download the server',
                            translations: {fr: 'Télécharger le serveur'},
                            slug: 'download',
                        },
                        {
                            label: 'Run a server',
                            translations: {fr: 'Lancer un serveur'},
                            slug: 'getting-started/server',
                        },
                        {
                            label: 'Create a plugin',
                            translations: {fr: 'Créer un plugin'},
                            slug: 'getting-started/first-plugin',
                        },
                    ],
                },
                {
                    label: 'Fundamentals',
                    translations: {fr: 'Les bases'},
                    items: [
                        {label: 'Events', translations: {fr: 'Événements'}, slug: 'guides/events'},
                        {label: 'Commands', translations: {fr: 'Commandes'}, slug: 'guides/commands'},
                        {label: 'Services', translations: {fr: 'Services'}, slug: 'guides/services'},
                        {
                            label: 'Threads and regions',
                            translations: {fr: 'Threads et régions'},
                            slug: 'guides/threads',
                        },
                        {label: 'Registries', translations: {fr: 'Registres'}, slug: 'guides/registries'},
                        {label: 'Permissions', translations: {fr: 'Permissions'}, slug: 'guides/permissions'},
                    ],
                },
                {
                    label: 'Guides',
                    translations: {fr: 'Guides'},
                    items: [
                        {
                            label: 'Players and entities',
                            translations: {fr: 'Joueurs et entités'},
                            slug: 'guides/players',
                        },
                        {
                            label: 'Items and inventories',
                            translations: {fr: 'Items et inventaires'},
                            slug: 'guides/items',
                        },
                        {
                            label: 'Worlds and generation',
                            translations: {fr: 'Mondes et génération'},
                            slug: 'guides/worlds',
                        },
                        {
                            label: 'Chat and server list',
                            translations: {fr: 'Chat et liste des serveurs'},
                            slug: 'guides/chat',
                        },
                        {label: 'Dialogs', translations: {fr: 'Dialogues'}, slug: 'guides/dialogs'},
                        {
                            label: 'Custom mobs and effects',
                            translations: {fr: 'Mobs et effets personnalisés'},
                            slug: 'guides/mobs',
                        },
                        {label: 'Enchantments', translations: {fr: 'Enchantements'}, slug: 'guides/enchantments'},
                        {label: 'Recipes', translations: {fr: 'Recettes'}, slug: 'guides/recipes'},
                        {label: 'Redstone', translations: {fr: 'Redstone'}, slug: 'guides/redstone'},
                        {label: 'Farming', translations: {fr: 'Agriculture'}, slug: 'guides/farming'},
                        {label: 'Portals', translations: {fr: 'Portails'}, slug: 'guides/portals'},
                        {label: 'Maps', translations: {fr: 'Cartes'}, slug: 'guides/maps'},
                        {label: 'Connections', translations: {fr: 'Connexions'}, slug: 'guides/connections'},
                        {
                            label: 'Plugin messages and transfers',
                            translations: {fr: 'Messages de plugin et transferts'},
                            slug: 'guides/messaging',
                        },
                        {label: 'Scenario tests', translations: {fr: 'Tests de scénario'}, slug: 'guides/testing'},
                    ],
                },
                {
                    label: 'Ecosystem',
                    translations: {fr: 'Écosystème'},
                    items: [
                        {
                            label: 'Compatible plugins',
                            translations: {fr: 'Plugins compatibles'},
                            slug: 'ecosystem/plugins',
                        },
                    ],
                },
                {
                    label: 'Reference',
                    translations: {fr: 'Référence'},
                    items: [
                        {label: 'fidorial.json', slug: 'reference/fidorial-json'},
                        {
                            label: 'Server configuration',
                            translations: {fr: 'Configuration du serveur'},
                            slug: 'reference/configuration',
                        },
                        {
                            label: 'Javadoc',
                            link: JAVADOC,
                            attrs: {target: '_blank', rel: 'noopener'},
                            badge: {text: {en: 'external', fr: 'externe'}, variant: 'default'},
                        },
                    ],
                },
            ],
        }),
    ],
});
