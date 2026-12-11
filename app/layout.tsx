import type {Metadata,Viewport} from 'next';
import './globals.css';
export const metadata:Metadata={title:'iqmaxx',description:'Безкоштовна бібліотека статей',manifest:'/manifest.webmanifest',
 appleWebApp:{capable:true,title:'iqmaxx',statusBarStyle:'default'},icons:{icon:'/icon-192.png',apple:'/apple-touch-icon.png'}};
export const viewport:Viewport={width:'device-width',initialScale:1,viewportFit:'cover',themeColor:[{media:'(prefers-color-scheme: light)',color:'#faf8f5'},{media:'(prefers-color-scheme: dark)',color:'#15181a'}]};
export default function Root({children}:{children:React.ReactNode}){return <html lang="uk"><body>{children}</body></html>}
