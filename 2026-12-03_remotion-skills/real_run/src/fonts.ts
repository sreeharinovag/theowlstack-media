import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

// Fonts are vendored in public/fonts (Michroma + Inter, SIL OFL) so renders work offline.
loadFont({family: 'Michroma', url: staticFile('fonts/Michroma-Regular.woff2'), weight: '400'});
loadFont({family: 'Inter', url: staticFile('fonts/Inter-Light.woff2'), weight: '300'});
loadFont({family: 'Inter', url: staticFile('fonts/Inter-SemiBold.woff2'), weight: '600'});
