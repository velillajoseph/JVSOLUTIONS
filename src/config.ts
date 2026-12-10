/**
 * Contact form delivery through Web3Forms (https://web3forms.com).
 *
 * Get a free access key by entering info@jvsolutions-llc.com at web3forms.com, then either
 * paste it below or set VITE_WEB3FORMS_KEY when building. The key is designed to be public:
 * it only allows sending form submissions to the email it was created for.
 *
 * Without a key the form falls back to opening the visitor's email app, pre-filled.
 */
export const WEB3FORMS_ACCESS_KEY: string = import.meta.env.VITE_WEB3FORMS_KEY ?? ''
